import { useCallback, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import { useCopy } from '@/hooks/admin/use-copy/helper'
import { adminApi } from '@/lib/api/admin'
import { restaurantsApi } from '@/lib/api/restaurants'
import { impersonationStore } from '@/lib/dashboard/impersonation-store'
import { restaurantStore } from '@/lib/dashboard/restaurant-store'
import { queryKeys } from '@/lib/query/keys'
import type { AdminVenue } from '@/types/admin'
import { menuUrl } from '@/utils/admin/format'

export type VenueChange = 'publish' | 'unpublish' | 'suspend' | 'reactivate' | 'retire' | 'restore'
export type VenueDialog = VenueChange | 'support' | 'edit' | 'access'

export interface OpenVenueDialog {
  kind: VenueDialog
  venue: AdminVenue
}

const DIALOGS: ReadonlyArray<string> = [
  'publish',
  'unpublish',
  'suspend',
  'reactivate',
  'retire',
  'restore',
  'support',
  'edit',
  'access',
] satisfies VenueDialog[]

export const VENUE_CHANGES: Record<
  VenueChange,
  {
    run: (id: string, reason: string) => Promise<AdminVenue>
    danger?: boolean
    reason?: 'required' | 'optional'
  }
> = {
  publish: { run: (id) => adminApi.setPublished(id, true) },
  unpublish: { run: (id) => adminApi.setPublished(id, false), danger: true },
  suspend: {
    run: (id, reason) => adminApi.setVenueActive(id, false, reason),
    danger: true,
    reason: 'required',
  },
  reactivate: {
    run: (id, reason) => adminApi.setVenueActive(id, true, reason || undefined),
    reason: 'optional',
  },
  retire: { run: (id) => adminApi.retireVenue(id), danger: true },
  restore: { run: (id) => adminApi.restoreVenue(id) },
}

export function isVenueChange(kind: VenueDialog): kind is VenueChange {
  return kind in VENUE_CHANGES
}

/** What can be done to a venue, from its row in the list or from its own page. */
export function useVenueActions() {
  const { t } = useTranslation('admin')
  const navigate = useNavigate()
  const copy = useCopy()
  const [dialog, setDialog] = useState<OpenVenueDialog | null>(null)
  const own = useQuery({ queryKey: queryKeys.restaurants, queryFn: () => restaurantsApi.list() })
  const isOwn = (venue: AdminVenue) => (own.data ?? []).some((item) => item.id === venue.id)

  const openOwn = (venue: AdminVenue) => {
    impersonationStore.clear()
    restaurantStore.set(venue.id)
    navigate('/dashboard')
  }

  const item = (id: string, danger = false): ActionMenuItem => ({
    id,
    label: t(`venueAction.${id}`),
    danger,
  })

  return {
    dialog,
    close: useCallback(() => setDialog(null), []),
    isOwn,
    items: (venue: AdminVenue, inList: boolean): ActionMenuItem[] => {
      const view = inList ? [item('view')] : []
      if (venue.deletedAt) return [...view, item('restore')]
      return [
        ...view,
        // On its own page these two are buttons already.
        ...(inList ? [item(isOwn(venue) ? 'openOwn' : 'support'), item('edit')] : []),
        item('copyLink'),
        item('access'),
        venue.isPublished ? item('unpublish') : item('publish'),
        venue.isActive ? item('suspend', true) : item('reactivate'),
        item('retire', true),
      ]
    },
    pick: (id: string, venue: AdminVenue) => {
      if (id === 'view') navigate(`/dashboard/admin/venues/${venue.id}`)
      else if (id === 'openOwn') openOwn(venue)
      else if (id === 'copyLink') copy(menuUrl(venue.slug))
      else if (DIALOGS.includes(id)) setDialog({ kind: id as VenueDialog, venue })
    },
  }
}
