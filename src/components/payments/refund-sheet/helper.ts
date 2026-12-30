import { useRef, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { ApiRequestError } from '@/lib/api/client'
import { paymentsApi } from '@/lib/api/payments'
import { queryKeys } from '@/lib/query/keys'
import type { Payment } from '@/types/payment'
import { errorMessage } from '@/utils/error-message'
import { formatMoney } from '@/utils/format'

const REASON_MAX = 100

/** Rupees and at most two decimals, or null. */
function parseAmount(raw: string): number | null {
  return /^\d+(\.\d{1,2})?$/.test(raw.trim()) ? Number(raw) : null
}

export function useRefundSheet(restaurantId: string, payment: Payment, onDone: () => void) {
  const { t } = useTranslation('payments')
  const queryClient = useQueryClient()
  // One key per refund somebody means to make. It survives a retry, so pressing
  // the button again after a dropped connection cannot send the money twice.
  const idempotencyKey = useRef(crypto.randomUUID())
  const [submitted, setSubmitted] = useState(false)
  const [amount, setAmount] = useState(String(payment.refundableAmount))
  const [reason, setReason] = useState('')

  const value = parseAmount(amount)
  const amountOk = value !== null && value > 0 && value <= payment.refundableAmount
  const reasonOk = reason.trim().length >= 3

  const refund = useMutation({
    mutationFn: (payload: { amount: number; reason: string }) =>
      paymentsApi.refund(restaurantId, payment.id, payload, idempotencyKey.current),
    onSuccess: onDone,
    onError: (error) => {
      // A clear "no" closes that request; the next press is a new one.
      if (error instanceof ApiRequestError && error.status >= 400 && error.status < 500) {
        idempotencyKey.current = crypto.randomUUID()
      }
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.paymentLists(restaurantId) }),
  })

  const limit = formatMoney(payment.refundableAmount, payment.currency)

  return {
    limit,
    amount,
    setAmount,
    amountError: submitted && !amountOk ? t('refund.amountError', { amount: limit }) : undefined,
    reason,
    setReason: (next: string) => setReason(next.slice(0, REASON_MAX)),
    reasonError: submitted && !reasonOk ? t('refund.reasonError') : undefined,
    submitLabel: amountOk
      ? t('refund.submit', { amount: formatMoney(value, payment.currency) })
      : t('refund.submitPlain'),
    submitting: refund.isPending,
    serverError: refund.isError ? errorMessage(refund.error) : '',
    submit: () => {
      setSubmitted(true)
      if (amountOk && reasonOk) refund.mutate({ amount: value, reason: reason.trim() })
    },
  }
}
