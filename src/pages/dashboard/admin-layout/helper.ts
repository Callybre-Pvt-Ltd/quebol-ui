import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'

import type { ShellNavGroup, ShellNavItem } from '@/components/dashboard/app-shell/helper'
import type { PaletteSource } from '@/components/dashboard/command-palette/helper'
import { PLATFORM_MOBILE_PATHS, PLATFORM_NAV, badgeText } from '@/constants/dashboard-nav'
import type { NavBadgeKey } from '@/constants/dashboard-nav'
import { adminApi } from '@/lib/api/admin'
import { restaurantsApi } from '@/lib/api/restaurants'
import { useAuth } from '@/lib/auth/use-auth'
import { impersonationStore } from '@/lib/dashboard/impersonation-store'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useAdminLayout() {
  const { t } = useTranslation(['shell', 'common'])
  const navigate = useNavigate()
  const { user } = useAuth()
  const { state } = useLocation()
  const leftSupport = Boolean((state as { leftSupport?: boolean } | null)?.leftSupport)
  useEffect(() => {
    if (leftSupport) impersonationStore.clear()
  }, [leftSupport])
  const allowed = Boolean(user?.isSuperAdmin)
  const [lookup, setLookup] = useState('')

  const waitlist = useQuery({
    queryKey: queryKeys.waitlist,
    queryFn: adminApi.waitlist,
    enabled: allowed,
    staleTime: freshFor.admin,
    refetchInterval: 120_000,
  })
  const support = useQuery({
    queryKey: queryKeys.adminSupportRequests({ page: 1, status: 'OPEN' }),
    queryFn: () => adminApi.supportRequests({ page: 1, status: 'OPEN' }),
    enabled: allowed,
    staleTime: freshFor.admin,
    refetchInterval: 120_000,
  })
  const venues = useQuery({
    queryKey: queryKeys.adminVenues({ page: 1, pageSize: 6, search: lookup }),
    queryFn: () => adminApi.venues({ page: 1, pageSize: 6, search: lookup }),
    enabled: allowed && lookup.length > 0,
    staleTime: freshFor.admin,
  })
  const own = useQuery({
    queryKey: queryKeys.restaurants,
    queryFn: () => restaurantsApi.list(),
    enabled: allowed,
  })

  const counts: Partial<Record<NavBadgeKey, number>> = {
    waitlist: waitlist.data?.length ?? 0,
    support: support.data?.total ?? 0,
  }
  const badgeFor = (key: NavBadgeKey | undefined) => {
    const count = key ? (counts[key] ?? 0) : 0
    if (!key || count === 0) return null
    return { text: badgeText(count), label: t(`badge.${key}`, { count }) }
  }

  const groups: ShellNavGroup[] = PLATFORM_NAV.map((section) => ({
    key: section.key,
    label: t(`group.${section.key}`),
    items: section.entries.map((entry) => ({
      to: entry.to,
      label: t(`nav.${entry.key}`),
      icon: entry.icon,
      exact: entry.exact,
      badge: badgeFor(entry.badge),
    })),
  }))
  const items = groups.flatMap((group) => group.items)

  const palette: PaletteSource = {
    placeholder: t('searchPlatform'),
    onSearch: setLookup,
    loading: venues.isFetching,
    results: lookup
      ? (venues.data?.items ?? []).map((venue) => ({
          id: `venue:${venue.id}`,
          label: venue.name,
          hint: t('nav.venues'),
          icon: Store,
          run: () => navigate(`/dashboard/admin/venues/${venue.id}`),
        }))
      : [],
  }

  return {
    user,
    allowed,
    groups,
    palette,
    mobileItems: PLATFORM_MOBILE_PATHS.map((path) => items.find((item) => item.to === path)).filter(
      (item): item is ShellNavItem => Boolean(item),
    ),
    ownsVenue: (own.data?.length ?? 0) > 0 || Boolean(user?.hasRestaurant),
  }
}
