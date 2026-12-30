import { ConciergeBell, LayoutGrid, Rows3 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { OrderCard } from '@/components/orders/order-card'
import { OrderDrawer } from '@/components/orders/order-drawer'
import { OrderTable } from '@/components/orders/order-table'
import { StopOrderDialog } from '@/components/orders/stop-order-dialog'
import { VenueScreen } from '@/components/dashboard/venue-screen'
import { WaiterCalls } from '@/components/dashboard/waiter-calls'
import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { DateField } from '@/components/global/date-field'
import { EmptyState } from '@/components/global/empty-state'
import { ErrorBoundary } from '@/components/global/error-boundary'
import { LoadError } from '@/components/global/load-error'
import { Masonry } from '@/components/global/masonry'
import { PageHeader } from '@/components/global/page-header'
import { PaginationBar } from '@/components/global/pagination-bar'
import { SearchInput } from '@/components/global/search-input'
import { Segmented } from '@/components/global/segmented'
import { Select } from '@/components/global/select'
import { Skeleton } from '@/components/global/skeleton'
import { MANAGE_ROLES } from '@/constants/roles'
import type { Restaurant } from '@/types/restaurant'

import { useOrdersPage } from './helper'
import type { DateFilter } from './helper'
import { DateRange, Filters, LoadingGrid, Page, SearchSlot, SelectSlot, StatusRow } from './styled'

export function OrdersPage() {
  return <VenueScreen cards={3}>{(restaurant) => <OrdersBody restaurant={restaurant} />}</VenueScreen>
}

function OrdersBody({ restaurant }: { restaurant: Restaurant }) {
  const { t } = useTranslation(['orders', 'common'])
  const navigate = useNavigate()
  const page = useOrdersPage(restaurant)
  const canManage = restaurant.viewerRole ? MANAGE_ROLES.includes(restaurant.viewerRole) : false
  const empty = page.query.isSuccess && page.orders.length === 0

  return (
    <Page>
      <PageHeader
        title={t('title')}
        hint={t('hint')}
        actions={
          <>
            <Badge tone={page.live ? 'success' : 'warning'} dot>
              {page.live ? t('live') : t('reconnecting')}
            </Badge>
            <Segmented
              label={t('view.label')}
              value={page.view}
              onChange={page.setView}
              options={[
                { value: 'board', label: t('view.board'), icon: LayoutGrid },
                { value: 'list', label: t('view.list'), icon: Rows3 },
              ]}
            />
          </>
        }
      />

      <WaiterCalls calls={page.waiterCalls} busyId={page.waiterBusy} onAck={page.ackWaiter} />

      <Filters>
        <SearchSlot>
          <SearchInput value={page.search} onChange={page.setSearch} placeholder={t('search')} />
        </SearchSlot>
        <SelectSlot>
          <Select value={page.table} options={page.tableOptions} onChange={page.setTable} />
        </SelectSlot>
        <SelectSlot>
          <Select
            value={page.date}
            options={page.dateOptions}
            onChange={(value) => page.setDate(value as DateFilter)}
          />
        </SelectSlot>
        {page.hasFilters && (
          <Button variant="ghost" onClick={page.clearFilters}>
            {t('clearFilters')}
          </Button>
        )}
      </Filters>
      {page.date === 'custom' && (
        <DateRange>
          <DateField label={t('date.from')} value={page.from} onChange={page.setFrom} />
          <DateField label={t('date.to')} value={page.to} onChange={page.setTo} />
        </DateRange>
      )}
      <StatusRow>
        <Segmented
          label={t('type.label')}
          value={page.type}
          options={page.typeOptions}
          onChange={page.setType}
        />
      </StatusRow>
      <StatusRow>
        <Segmented
          label={t('filter.label')}
          value={page.filter}
          options={page.filterOptions}
          onChange={page.setFilter}
        />
      </StatusRow>

      {page.query.isLoading && (
        <LoadingGrid>
          <Skeleton height="220px" />
          <Skeleton height="280px" />
          <Skeleton height="180px" />
        </LoadingGrid>
      )}
      {page.query.isError && page.orders.length === 0 && (
        <LoadError onRetry={() => void page.query.refetch()} />
      )}
      {empty && (
        <EmptyState
          icon={ConciergeBell}
          title={page.hasFilters ? t('empty.filtered') : t('empty.title')}
          hint={page.hasFilters ? t('empty.filteredHint') : t('empty.hint')}
          action={
            page.hasFilters ? (
              <Button variant="outline" onClick={page.clearFilters}>
                {t('clearFilters')}
              </Button>
            ) : canManage ? (
              <Button onClick={() => navigate('/dashboard/tables')}>{t('empty.action')}</Button>
            ) : undefined
          }
        />
      )}

      {page.orders.length > 0 && page.view === 'board' && (
        <Masonry
          label={t('title')}
          items={page.orders}
          itemKey={(order) => order.id}
          resetKey={page.boardKey}
          renderItem={(order) => (
            /* One ticket with odd data must not blank the whole board mid-service. */
            <ErrorBoundary area="dashboard.orderCard" variant="inline">
              <OrderCard
                order={order}
                currency={restaurant.currency}
                fresh={page.freshIds.has(order.id)}
                busy={page.actions.busyIds.has(order.id)}
                canCancel={page.canCancelOrders}
                onOpen={() => page.openOrder(order.id)}
                onAdvance={(target) => page.actions.advance(order, target)}
                onStop={(kind) => page.actions.askStop(order, kind)}
              />
            </ErrorBoundary>
          )}
        />
      )}
      {page.orders.length > 0 && page.view === 'list' && (
        <Card flush>
          <OrderTable
            orders={page.orders}
            currency={restaurant.currency}
            busyIds={page.actions.busyIds}
            onOpen={page.openOrder}
            onAdvance={page.actions.advance}
          />
        </Card>
      )}

      <PaginationBar
        page={page.page}
        pages={page.pages}
        total={page.total}
        pageSize={page.pageSize}
        onPage={page.setPage}
        rangeLabel={t('range', { page: page.page, pages: page.pages, count: page.total })}
        prevLabel={t('common:actions.previous')}
        nextLabel={t('common:actions.next')}
      />

      <OrderDrawer
        orderId={page.openOrderId}
        restaurant={restaurant}
        actions={page.actions}
        canCancel={page.canCancelOrders}
        onClose={page.closeOrder}
      />
      <StopOrderDialog actions={page.actions} />
    </Page>
  )
}
