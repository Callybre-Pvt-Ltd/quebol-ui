import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { PAYMENTS_PAGE_SIZE } from '@/constants/payment'
import { paymentsApi } from '@/lib/api/payments'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { ListPaymentsParams, Payment, PaymentAttemptStatus } from '@/types/payment'

export const PAYMENT_FILTERS = ['ALL', 'SUCCESS', 'OPEN', 'CLOSED'] as const
export type PaymentFilter = (typeof PAYMENT_FILTERS)[number]

const FILTER_STATUSES: Record<PaymentFilter, PaymentAttemptStatus[] | undefined> = {
  ALL: undefined,
  SUCCESS: ['SUCCESS'],
  OPEN: ['INITIATED', 'PENDING'],
  CLOSED: ['FAILED', 'EXPIRED'],
}

export function usePaymentHistory(restaurantId: string) {
  const [filter, setFilter] = useState<PaymentFilter>('ALL')
  const [page, setPage] = useState(1)
  const [refunding, setRefunding] = useState<Payment | null>(null)

  const params: ListPaymentsParams = {
    page,
    pageSize: PAYMENTS_PAGE_SIZE,
    status: FILTER_STATUSES[filter],
  }
  const query = useQuery({
    queryKey: queryKeys.payments(restaurantId, params),
    queryFn: () => paymentsApi.list(restaurantId, params),
    enabled: Boolean(restaurantId),
    staleTime: freshFor.live,
    placeholderData: (previous) => previous,
  })

  const total = query.data?.total ?? 0

  return {
    payments: query.data?.items ?? [],
    loading: query.isLoading,
    failed: query.isError && !query.data,
    retry: () => void query.refetch(),
    filter,
    setFilter: (value: string) => {
      setFilter(value as PaymentFilter)
      setPage(1)
    },
    page,
    setPage,
    pages: Math.max(1, Math.ceil(total / PAYMENTS_PAGE_SIZE)),
    total,
    refunding,
    askRefund: setRefunding,
    closeRefund: () => setRefunding(null),
  }
}
