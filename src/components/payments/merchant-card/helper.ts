import { useEffect, useRef } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'react-router-dom'

import { useVenueRole } from '@/components/dashboard/role-gate/helper'
import { RESUMABLE_STATUSES, UNCONNECTED_STATUSES } from '@/constants/payment'
import { paymentsApi } from '@/lib/api/payments'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { errorMessage } from '@/utils/error-message'

/** Set on the address Cashfree sends the owner back to. */
const RETURNED = 'returned'

export function useMerchantCard(restaurantId: string) {
  const queryClient = useQueryClient()
  const isOwner = useVenueRole() === 'OWNER'
  const [params, setParams] = useSearchParams()
  const returned = params.has(RETURNED)
  const refreshedOnReturn = useRef(false)

  const query = useQuery({
    queryKey: queryKeys.merchant(restaurantId),
    queryFn: () => paymentsApi.merchant(restaurantId),
    enabled: Boolean(restaurantId),
    staleTime: freshFor.live,
  })
  const merchant = query.data

  const refresh = useMutation({
    mutationFn: () => paymentsApi.refreshMerchant(restaurantId),
    onSuccess: (state) => queryClient.setQueryData(queryKeys.merchant(restaurantId), state),
  })

  const resume = useMutation({
    mutationFn: () => paymentsApi.onboardingLink(restaurantId),
    onSuccess: (url) => window.location.assign(url),
  })

  const connected = Boolean(merchant && !UNCONNECTED_STATUSES.includes(merchant.status))

  // Coming back from Cashfree proves nothing by itself — ask what changed.
  const askAgain = refresh.mutate
  useEffect(() => {
    if (!returned || !merchant || refreshedOnReturn.current) return
    refreshedOnReturn.current = true
    if (merchant.available && connected) askAgain()
    setParams(
      (current) => {
        current.delete(RETURNED)
        return current
      },
      { replace: true },
    )
  }, [returned, merchant, connected, askAgain, setParams])

  const failure = resume.error ?? refresh.error

  return {
    merchant,
    failed: query.isError,
    retry: () => void query.refetch(),
    usable: Boolean(merchant?.available && merchant.currencySupported),
    connected,
    isOwner,
    canResume: Boolean(isOwner && merchant && RESUMABLE_STATUSES.includes(merchant.status)),
    resume: () => resume.mutate(),
    // Stays busy after success: the browser is on its way to Cashfree.
    resuming: resume.isPending || resume.isSuccess,
    refresh: () => refresh.mutate(),
    refreshing: refresh.isPending,
    error: failure ? errorMessage(failure) : '',
  }
}
