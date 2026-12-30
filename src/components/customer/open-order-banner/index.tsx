import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { GuestStatusBadge } from '@/components/customer/guest-status-badge'
import type { Order } from '@/types/order'

import { Banner, Go, Title } from './styled'

/** The way back to an order that is still open, from anywhere on the menu. */
export function OpenOrderBanner({ order, onOpen }: { order: Order; onOpen: () => void }) {
  const { t } = useTranslation('guest')
  return (
    <Banner type="button" onClick={onOpen}>
      <Title>{t('watch.liveOrder', { number: order.orderNumber })}</Title>
      <GuestStatusBadge status={order.status} />
      <Go>
        {t(order.status === 'AWAITING_PAYMENT' ? 'watch.pay' : 'watch.track')}
        <ChevronRight aria-hidden />
      </Go>
    </Banner>
  )
}
