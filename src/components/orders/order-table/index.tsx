import { useTranslation } from 'react-i18next'

import { PaymentLabel } from '@/components/orders/payment-label'
import { Button } from '@/components/global/button'
import { DataTable } from '@/components/global/data-table'
import { StatusBadge } from '@/components/global/status-badge'
import { nextStatus } from '@/constants/order-stage'
import type { Order, OrderStatus } from '@/types/order'
import { formatMoney, timeAgo } from '@/utils/format'
import { orderPlace } from '@/utils/orders/print'

import { itemSummary } from './helper'
import { Muted, Primary, Summary } from './styled'

export function OrderTable({
  orders,
  currency,
  busyIds,
  onOpen,
  onAdvance,
}: {
  orders: Order[]
  currency: string
  busyIds: ReadonlySet<string>
  onOpen: (orderId: string) => void
  onAdvance: (order: Order, target: OrderStatus) => void
}) {
  const { t } = useTranslation(['orders', 'common'])
  return (
    <DataTable
      label={t('title')}
      rows={orders}
      rowKey={(order) => order.id}
      onRowClick={(order) => onOpen(order.id)}
      columns={[
        {
          key: 'order',
          header: t('column.order'),
          primary: true,
          render: (order) => (
            <Primary>
              #{order.orderNumber} · {orderPlace(order)}
              {order.customer?.name && <Muted>{order.customer.name}</Muted>}
            </Primary>
          ),
        },
        {
          key: 'items',
          header: t('column.items'),
          render: (order) => <Summary>{itemSummary(order)}</Summary>,
        },
        { key: 'status', header: t('column.status'), render: (order) => <StatusBadge status={order.status} /> },
        { key: 'payment', header: t('column.payment'), render: (order) => <PaymentLabel order={order} /> },
        { key: 'placed', header: t('column.placed'), render: (order) => timeAgo(order.createdAt) },
        {
          key: 'total',
          header: t('column.total'),
          align: 'right',
          render: (order) => formatMoney(order.total, currency),
        },
        {
          key: 'action',
          header: '',
          align: 'right',
          render: (order) => {
            const next = nextStatus(order)
            if (!next) return null
            return (
              <Button
                size="sm"
                variant="outline"
                loading={busyIds.has(order.id)}
                onClick={(event) => {
                  event.stopPropagation()
                  onAdvance(order, next)
                }}
              >
                {t(order.orderType === 'PARCEL' ? `advanceParcel.${order.status}` : `advance.${order.status}`)}
              </Button>
            )
          },
        },
      ]}
    />
  )
}
