import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useVenueActions } from '@/components/admin/venue-dialogs/helper'
import { VENUE_KINDS } from '@/components/admin/venue-form/helper'
import { oneOf, useListParams } from '@/hooks/admin/use-list-params/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { VenueListParams } from '@/types/admin'

const STATUSES = ['ACTIVE', 'SUSPENDED', 'UNPUBLISHED', 'EXPIRED', 'RETIRED'] as const
const SORTS = ['newest', 'name', 'orders'] as const

export function useVenuesPage() {
  const { t } = useTranslation('admin')
  const list = useListParams()
  const actions = useVenueActions()
  const [adding, setAdding] = useState(false)

  const status = oneOf(list.get('status'), STATUSES)
  const kind = oneOf(list.get('kind'), VENUE_KINDS)
  const sort = oneOf(list.get('sort'), SORTS) ?? 'newest'
  const params: VenueListParams = {
    page: list.page,
    search: list.settledSearch || undefined,
    status,
    kind,
    sort,
  }
  const query = useQuery({
    queryKey: queryKeys.adminVenues(params),
    queryFn: () => adminApi.venues(params),
    staleTime: freshFor.admin,
    placeholderData: keepPreviousData,
  })

  return {
    list,
    actions,
    query,
    venues: query.data?.items ?? [],
    total: query.data?.total ?? 0,
    status: status ?? '',
    kind: kind ?? '',
    sort,
    statusOptions: [
      { value: '', label: t('venues.allStatuses') },
      ...STATUSES.map((value) => ({ value, label: t(`venues.status.${value}`) })),
    ],
    kindOptions: [
      { value: '', label: t('venues.allKinds') },
      ...VENUE_KINDS.map((value) => ({ value, label: t(`kind.${value}`) })),
    ],
    sortOptions: SORTS.map((value) => ({ value, label: t(`venues.sort.${value}`) })),
    filtered: Boolean(list.search || status || kind),
    adding,
    openAdd: () => setAdding(true),
    closeAdd: () => setAdding(false),
  }
}
