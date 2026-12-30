import { Phone, Printer, ReceiptText } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { BillLines } from '@/components/orders/bill-lines'
import { OrderButtons } from '@/components/orders/order-buttons'
import { itemExtras } from '@/components/orders/order-card/helper'
import { PaymentLabel } from '@/components/orders/payment-label'
import { Button } from '@/components/global/button'
import { LoadError } from '@/components/global/load-error'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Skeleton } from '@/components/global/skeleton'
import { StatusBadge } from '@/components/global/status-badge'
import { Timeline } from '@/components/global/timeline'
import { isOpen } from '@/constants/order-stage'
import type { OrderActions } from '@/hooks/orders/use-order-actions/helper'
import type { Restaurant } from '@/types/restaurant'
import { formatDate, formatMoney, formatTime } from '@/utils/format'
import { kitchenTicketHtml, orderPlace, printHtml, receiptHtml } from '@/utils/orders/print'

import { historyEntries, useOrderDrawer } from './helper'
import { Badges, Buttons, Facts, Heading, Item, Items, Muted, Note, Price, Section, Stack } from './styled'

export function OrderDrawer({
  orderId,
  restaurant,
  actions,
  canCancel,
  onClose,
}: {
  orderId: string | null
  restaurant: Restaurant
  actions: OrderActions
  canCancel: boolean
  onClose: () => void
}) {
  const { t } = useTranslation(['orders', 'common'])
  const query = useOrderDrawer(restaurant.id, orderId)
  const order = query.data
  const phone = order?.customer?.contactNumber?.trim()

  return (
    <Modal
      open={Boolean(orderId)}
      side="right"
      size="sm"
      onClose={onClose}
      title={order ? t('drawerTitle', { number: order.orderNumber }) : t('order')}
      description={order && `${orderPlace(order)} · ${formatDate(order.createdAt)}, ${formatTime(order.createdAt)}`}
      footer={
        order &&
        isOpen(order.status) && (
          <Buttons>
            <OrderButtons
              order={order}
              busy={actions.busyIds.has(order.id)}
              canCancel={canCancel}
              onAdvance={(target) => actions.advance(order, target)}
              onStop={(kind) => actions.askStop(order, kind)}
            />
          </Buttons>
        )
      }
    >
      {query.isLoading && <Skeleton height="320px" />}
      {query.isError && <LoadError onRetry={() => void query.refetch()} />}
      {order && (
        <Stack>
          <Badges>
            <StatusBadge status={order.status} />
            <PaymentLabel order={order} />
          </Badges>

          {order.customer && (
            <Section>
              <Heading>{t('guest')}</Heading>
              <Facts>
                <span>{order.customer.name}</span>
                <Muted>{t('guests', { count: order.customer.guestCount })}</Muted>
                {phone && (
                  <a href={`tel:${phone}`}>
                    <Phone aria-hidden />
                    {phone}
                  </a>
                )}
              </Facts>
            </Section>
          )}

          <Section>
            <Heading>{t('items')}</Heading>
            <Items>
              {order.items.map((item) => (
                <Item key={item.id}>
                  <div>
                    {item.quantity} × {item.nameSnapshot}
                    <Muted>{itemExtras(item)}</Muted>
                    {item.notes && <Note>{item.notes}</Note>}
                  </div>
                  <Price>{formatMoney(item.subtotal, restaurant.currency)}</Price>
                </Item>
              ))}
            </Items>
            {order.notes && <Notice tone="warning">{order.notes}</Notice>}
          </Section>

          <BillLines
            currency={restaurant.currency}
            taxLabel={restaurant.taxLabel}
            subtotal={order.subtotal}
            discount={order.discount}
            serviceCharge={order.serviceCharge}
            tax={order.tax}
            total={order.total}
          />

          <Badges>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Printer aria-hidden />}
              onClick={() => printHtml(kitchenTicketHtml(order, restaurant))}
            >
              {t('print.kitchen')}
            </Button>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<ReceiptText aria-hidden />}
              onClick={() => printHtml(receiptHtml(order, restaurant))}
            >
              {t('print.bill')}
            </Button>
          </Badges>

          <Section>
            <Heading>{t('history')}</Heading>
            <Timeline label={t('history')} entries={historyEntries(order, t)} />
          </Section>
        </Stack>
      )}
    </Modal>
  )
}
