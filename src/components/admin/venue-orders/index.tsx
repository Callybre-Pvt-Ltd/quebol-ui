import { ReceiptText } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Pager } from '@/components/admin/pager'
import { Filters, Name, SelectSlot, Stack } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import { DataTable } from '@/components/global/data-table'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Select } from '@/components/global/select'
import { StatusBadge } from '@/components/global/status-badge'
import type { AdminVenue } from '@/types/admin'
import { formatMoment } from '@/utils/admin/format'
import { formatMoney } from '@/utils/format'

import { useVenueOrders } from './helper'

export function VenueOrders({ venue }: { venue: AdminVenue }) {
  const { t } = useTranslation('admin')
  const state = useVenueOrders(venue.id)
  if (state.query.isError) return <LoadError onRetry={() => void state.query.refetch()} />
  return (
    <Stack>
      <Filters>
        <SelectSlot>
          <Select value={state.status} options={state.statusOptions} onChange={state.setStatus} />
        </SelectSlot>
      </Filters>
      <Card title={t('venue.tab.orders')} hint={t('venue.ordersPrivacy')} flush>
        <DataTable
          label={t('venue.tab.orders')}
          rows={state.orders}
          loading={state.query.isLoading}
          rowKey={(order) => order.id}
          empty={
            <EmptyState
              bare
              icon={ReceiptText}
              title={t('venue.ordersEmpty')}
              hint={t('venue.ordersEmptyHint')}
            />
          }
          columns={[
            {
              key: 'order',
              header: t('venue.column.order'),
              primary: true,
              render: (order) => (
                <Name>
                  {order.tableNumber
                    ? t('venue.orderAt', { number: order.orderNumber, table: order.tableNumber })
                    : t('venue.order', { number: order.orderNumber })}
                </Name>
              ),
            },
            {
              key: 'status',
              header: t('venue.column.status'),
              render: (order) => <StatusBadge status={order.status} />,
            },
            {
              key: 'placed',
              header: t('venue.column.placed'),
              render: (order) => formatMoment(order.createdAt),
            },
            {
              key: 'items',
              header: t('venue.column.items'),
              align: 'right',
              render: (order) => order.itemCount,
            },
            {
              key: 'total',
              header: t('venue.column.total'),
              align: 'right',
              render: (order) => formatMoney(order.total, venue.currency),
            },
          ]}
        />
      </Card>
      <Pager page={state.page} total={state.total} onPage={state.setPage} />
    </Stack>
  )
}
