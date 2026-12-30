import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useParams, useSearchParams } from 'react-router-dom'

import { useVenueActions } from '@/components/admin/venue-dialogs/helper'
import { oneOf } from '@/hooks/admin/use-list-params/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

const TABS = ['summary', 'orders', 'menu', 'team', 'config', 'usage', 'activity'] as const
export type VenueTab = (typeof TABS)[number]

export function useVenuePage() {
  const { t } = useTranslation('admin')
  const { venueId = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const actions = useVenueActions()
  const query = useQuery({
    queryKey: queryKeys.adminVenue(venueId),
    queryFn: () => adminApi.venue(venueId),
    staleTime: freshFor.admin,
  })
  return {
    query,
    actions,
    detail: query.data ?? null,
    tab: oneOf(params.get('tab') ?? '', TABS) ?? 'summary',
    setTab: (tab: VenueTab) => setParams(tab === 'summary' ? {} : { tab }, { replace: true }),
    tabs: TABS.map((value) => ({ value, label: t(`venue.tab.${value}`) })),
  }
}
