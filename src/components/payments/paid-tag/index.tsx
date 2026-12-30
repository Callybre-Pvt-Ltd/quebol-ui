import { useTranslation } from 'react-i18next'

import { TonePill } from '@/components/payments/tone-pill'
import type { Order } from '@/types/order'

/** Whether an order's money has already arrived. Silent for counter orders. */
export function PaidTag({ order }: { order: Order }) {
  const { t } = useTranslation('payments')
  if (order.paymentMethod !== 'ONLINE' || order.paymentStatus === 'UNPAID') return null
  return (
    <TonePill
      tone={order.paymentStatus === 'PAID' ? 'good' : 'quiet'}
      label={t(`tag.${order.paymentStatus}`)}
    />
  )
}
