import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { CLOSED_STATUSES, OPEN_STATUSES } from '@/constants/order-stage'
import { oneOf } from '@/hooks/admin/use-list-params/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

const STATUSES = [...OPEN_STATUSES, ...CLOSED_STATUSES]

export function useVenueOrders(venueId: string) {
  const { t } = useTranslation(['admin', 'common'])
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('')
  const params = { page, status: oneOf(status, STATUSES) }
  const query = useQuery({
    queryKey: queryKeys.adminVenueOrders(venueId, params),
    queryFn: () => adminApi.venueOrders(venueId, params),
    staleTime: freshFor.admin,
    placeholderData: keepPreviousData,
  })
  return {
    query,
    orders: query.data?.items ?? [],
    total: query.data?.total ?? 0,
    page,
    setPage,
    status,
    setStatus: (value: string) => {
      setStatus(value)
      setPage(1)
    },
    statusOptions: [
      { value: '', label: t('venue.allOrders') },
      ...STATUSES.map((value) => ({ value, label: t(`common:status.${value}`) })),
    ],
  }
}
