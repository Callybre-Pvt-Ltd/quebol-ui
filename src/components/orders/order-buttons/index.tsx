import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/global/action-menu'
import { Button } from '@/components/global/button'
import { nextStatus, canReject } from '@/constants/order-stage'
import type { StopKind } from '@/hooks/orders/use-order-actions/helper'
import type { Order, OrderStatus } from '@/types/order'

import { menuItems } from './helper'
import { Grow, Row } from './styled'

export interface OrderButtonsProps {
  order: Order
  busy: boolean
  canCancel: boolean
  onAdvance: (target: OrderStatus) => void
  onStop: (kind: StopKind) => void
}

/** The next step as one big button. Shortcuts and ways out sit behind the menu. */
export function OrderButtons({ order, busy, canCancel, onAdvance, onStop }: OrderButtonsProps) {
  const { t } = useTranslation('orders')
  const next = nextStatus(order)
  const items = menuItems(order, canCancel, t)
  if (!next) return null

  return (
    <Row>
      <Grow>
        <Button
          fullWidth
          variant={canReject(order.status) ? 'primary' : 'secondary'}
          loading={busy}
          onClick={() => onAdvance(next)}
        >
          {t(order.orderType === 'PARCEL' ? `advanceParcel.${order.status}` : `advance.${order.status}`)}
        </Button>
      </Grow>
      {canReject(order.status) && (
        <Button variant="outline" disabled={busy} onClick={() => onStop('reject')}>
          {t('reject')}
        </Button>
      )}
      {items.length > 0 && (
        <ActionMenu
          label={t('moreActions', { number: order.orderNumber })}
          items={items}
          disabled={busy}
          onPick={(id) => (id === 'cancel' ? onStop('cancel') : onAdvance('COMPLETED'))}
        />
      )}
    </Row>
  )
}
