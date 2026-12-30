import { useMutation, useQueryClient } from '@tanstack/react-query'

import { paymentsApi } from '@/lib/api/payments'
import { queryKeys } from '@/lib/query/keys'
import type { Payment } from '@/types/payment'
import { errorMessage } from '@/utils/error-message'

export function usePaymentItem(restaurantId: string, payment: Payment) {
  const queryClient = useQueryClient()
  const refresh = useMutation({
    mutationFn: () => paymentsApi.refresh(restaurantId, payment.id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.paymentLists(restaurantId) }),
  })

  return {
    refresh: () => refresh.mutate(),
    refreshing: refresh.isPending,
    error: refresh.isError ? errorMessage(refresh.error) : '',
    canRefund: payment.status === 'SUCCESS' && payment.refundableAmount > 0,
    // Nothing more will ever be reported about an attempt that took no money.
    canRefresh: payment.status !== 'FAILED' && payment.status !== 'EXPIRED',
    needsAttention: payment.refundDue || payment.review !== null,
  }
}
