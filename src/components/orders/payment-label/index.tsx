import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import type { Order } from '@/types/order'

/** Whether the money for a ticket has arrived, and if not, where it will be taken. */
export function PaymentLabel({ order }: { order: Order }) {
  const { t } = useTranslation(['orders', 'payments'])
  if (order.paymentStatus === 'UNPAID') {
    return (
      <Badge>{order.paymentMethod === 'ONLINE' ? t('payment.onlineUnpaid') : t('payment.counter')}</Badge>
    )
  }
  return (
    <Badge tone={order.paymentStatus === 'PAID' ? 'success' : 'neutral'}>
      {t(`payments:tag.${order.paymentStatus}`)}
    </Badge>
  )
}
