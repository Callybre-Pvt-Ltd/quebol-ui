import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { ApiRequestError } from '@/lib/api/client'
import { paymentsApi } from '@/lib/api/payments'
import { CheckoutUnavailableError, openCheckout } from '@/lib/payments/cashfree'
import { queryKeys } from '@/lib/query/keys'
import type { Order } from '@/types/order'
import type { PaymentState } from '@/types/payment'
import { errorMessage } from '@/utils/error-message'
import { isIndianMobile } from '@/utils/payments/phone'

/** Quick while the guest is waiting for an answer, then easing off. */
const RECHECK_MS = 5_000
const SLOW_RECHECK_MS = 20_000
const QUICK_CHECKS = 12

/** Tries that ended without money moving, in Cashfree's words. */
const DEAD_TRIES = new Set(['FAILED', 'CANCELLED', 'VOID'])

type PayNotice = 'pending' | 'failed' | 'unfinished' | 'unknown' | null

function noticeFor(state: PaymentState | undefined, tried: boolean, lost: boolean): PayNotice {
  if (lost) return 'unknown'
  if (state?.lastTry === 'PENDING') return 'pending'
  if (state?.lastTry && DEAD_TRIES.has(state.lastTry)) return 'failed'
  // No recorded try is just that: the guest closed the window, nothing failed.
  if (tried || state?.lastTry) return 'unfinished'
  return null
}

export function usePayOnline(order: Order) {
  const { t } = useTranslation('guest')
  const queryClient = useQueryClient()
  const [phone, setPhone] = useState('')
  const [phoneNeeded, setPhoneNeeded] = useState(false)
  const [phoneError, setPhoneError] = useState<string>()
  const [tried, setTried] = useState(false)

  // The webhook normally moves the ticket on by itself, over the socket. This is
  // for a guest who has just come back from their bank and is staring at us.
  const check = useQuery({
    queryKey: queryKeys.paymentState(order.id),
    queryFn: () => paymentsApi.verify(order.id),
    staleTime: 0,
    refetchOnWindowFocus: 'always',
    retry: false,
    refetchInterval: (query) => {
      if (!tried && query.state.data?.lastTry !== 'PENDING') return false
      return query.state.dataUpdateCount > QUICK_CHECKS ? SLOW_RECHECK_MS : RECHECK_MS
    },
  })
  const state = check.data

  useEffect(() => {
    if (!state) return
    if (state.orderStatus === order.status && state.paymentStatus === order.paymentStatus) return
    void queryClient.invalidateQueries({ queryKey: queryKeys.order(order.id), exact: true })
  }, [state, order.id, order.status, order.paymentStatus, queryClient])

  const pay = useMutation({
    mutationFn: async () => {
      const checkout = await paymentsApi.start(order.id, phoneNeeded ? phone.trim() : undefined)
      if (!checkout.paymentSessionId) return
      await openCheckout(checkout.paymentSessionId, checkout.environment)
      setTried(true)
    },
    onError: (error) => {
      if (error instanceof ApiRequestError && error.code === 'PAYMENT_PHONE_REQUIRED') {
        setPhoneNeeded(true)
      }
    },
    onSettled: () => check.refetch(),
  })

  const askedForPhone =
    pay.error instanceof ApiRequestError && pay.error.code === 'PAYMENT_PHONE_REQUIRED'

  return {
    phoneNeeded,
    phone,
    phoneError,
    setPhone: (value: string) => {
      setPhone(value)
      setPhoneError(undefined)
    },
    notice: noticeFor(state, tried, check.isError),
    retrying: tried || Boolean(state?.lastTry),
    error:
      !pay.isError || askedForPhone
        ? ''
        : pay.error instanceof CheckoutUnavailableError
          ? t('payOnline.sdkFailed')
          : errorMessage(pay.error),
    paying: pay.isPending,
    pay: () => {
      if (phoneNeeded && !isIndianMobile(phone)) {
        setPhoneError(t('payOnline.phoneError'))
        return
      }
      pay.mutate()
    },
  }
}
