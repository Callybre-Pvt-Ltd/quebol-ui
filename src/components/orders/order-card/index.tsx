import { Clock, MessageSquareText, TriangleAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { OrderButtons } from '@/components/orders/order-buttons'
import { PaymentLabel } from '@/components/orders/payment-label'
import { StatusBadge } from '@/components/global/status-badge'
import type { StopKind } from '@/hooks/orders/use-order-actions/helper'
import type { Order, OrderStatus } from '@/types/order'
import { formatDate, formatMoney, formatTime } from '@/utils/format'
import { orderPlace } from '@/utils/orders/print'

import { itemExtras, useOrderCard } from './helper'
import {
  Actions,
  Card,
  Extras,
  Foot,
  Head,
  Item,
  ItemNote,
  Items,
  Meta,
  More,
  Name,
  Note,
  Number,
  Open,
  Place,
  Quantity,
  Total,
  Wait,
} from './styled'

export interface OrderCardProps {
  order: Order
  currency: string
  fresh: boolean
  busy: boolean
  canCancel: boolean
  onOpen: () => void
  onAdvance: (target: OrderStatus) => void
  onStop: (kind: StopKind) => void
}

export function OrderCard({
  order,
  currency,
  fresh,
  busy,
  canCancel,
  onOpen,
  onAdvance,
  onStop,
}: OrderCardProps) {
  const { t } = useTranslation(['orders', 'common'])
  const card = useOrderCard(order)
  const guest = order.customer?.name?.trim()

  return (
    <Card $status={order.status} $fresh={fresh} aria-busy={busy}>
      <Head>
        <Place>{orderPlace(order)}</Place>
        <StatusBadge status={order.status} />
      </Head>
      <Meta>
        <Open type="button" data-open onClick={onOpen} aria-label={t('openOrder', { number: order.orderNumber })}>
          <Number>#{order.orderNumber}</Number>
        </Open>
        {guest && <span>{guest}</span>}
        {order.orderType === 'PARCEL' && (
          <>
            {order.customer?.contactNumber && <span>{order.customer.contactNumber}</span>}
            <span>
              {order.pickupAt
                ? t('pickupAt', { when: `${formatDate(order.pickupAt)}, ${formatTime(order.pickupAt)}` })
                : t('pickupAsap')}
            </span>
            {order.pickupNote && <span>{order.pickupNote}</span>}
          </>
        )}
        {card.open ? (
          <Wait $late={card.late}>
            {card.late ? <TriangleAlert aria-hidden /> : <Clock aria-hidden />}
            {t('minutes', { count: card.waited })}
            {order.prepMinutes !== null && ` / ${t('minutes', { count: order.prepMinutes })}`}
          </Wait>
        ) : (
          <span>
            {formatDate(order.createdAt)}, {formatTime(order.createdAt)}
          </span>
        )}
      </Meta>

      <Items>
        {card.lines.map((item) => {
          const extras = itemExtras(item)
          return (
            <Item key={item.id}>
              <Quantity>{item.quantity}×</Quantity>
              <div>
                <Name>{item.nameSnapshot}</Name>
                {extras && <Extras>{extras}</Extras>}
                {item.notes && <ItemNote>{item.notes}</ItemNote>}
              </div>
            </Item>
          )
        })}
        {card.hiddenLines > 0 && <More>{t('moreItems', { count: card.hiddenLines })}</More>}
      </Items>

      {order.notes && (
        <Note>
          <MessageSquareText aria-hidden />
          <span>{order.notes}</span>
        </Note>
      )}

      <Foot>
        <Total>{formatMoney(order.total, currency)}</Total>
        <PaymentLabel order={order} />
      </Foot>
      {card.open && (
        <Actions>
          <OrderButtons
            order={order}
            busy={busy}
            canCancel={canCancel}
            onAdvance={onAdvance}
            onStop={onStop}
          />
        </Actions>
      )}
    </Card>
  )
}
