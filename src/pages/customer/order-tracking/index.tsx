import { ReceiptText } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { CallWaiterButton } from '@/components/customer/call-waiter'
import { OrderLines } from '@/components/customer/order-lines'
import { OrderTimeline } from '@/components/customer/order-timeline'
import { PayOnline } from '@/components/customer/pay-online'
import { ReviewForm } from '@/components/customer/review-form'
import { UpiPay } from '@/components/customer/upi-pay'
import { VenueFollow } from '@/components/customer/venue-follow'
import { WaitFacts } from '@/components/customer/wait-facts'
import { WaitGame } from '@/components/customer/wait-game'
import { WaitGamesRow } from '@/components/customer/wait-games-row'
import { WaitSpiceSnap } from '@/components/customer/wait-spice-snap'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { Skeleton } from '@/components/global/skeleton'
import { ThermalReceiptModal } from '@/components/global/thermal-receipt'
import { BillLines } from '@/components/orders/bill-lines'
import { PaidTag } from '@/components/payments/paid-tag'
import { useCustomerContext } from '@/hooks/customer/context'

import { formatDate, formatTime } from '@/utils/format'

import { useOrderTracking } from './helper'
import {
  Actions,
  Column,
  Columns,
  Divided,
  Header,
  Headline,
  Hint,
  Meta,
  Note,
  Page,
} from './styled'

export function OrderTrackingPage() {
  const { t } = useTranslation(['guest', 'common'])
  const { locationLabel } = useCustomerContext()
  const page = useOrderTracking()
  const { order, restaurant, query } = page

  if (query.isLoading) {
    return (
      <Page aria-busy>
        <Skeleton height="72px" />
        <Columns>
          <Skeleton height="320px" />
          <Skeleton height="240px" />
        </Columns>
      </Page>
    )
  }

  if (!order) {
    return (
      <Page>
        {page.notFound ? (
          <EmptyState
            icon={ReceiptText}
            title={t('track.notFound')}
            hint={t('track.notFoundHint')}
            action={<Button onClick={page.goMenu}>{t('track.backToMenu')}</Button>}
          />
        ) : (
          <LoadError onRetry={() => void query.refetch()} />
        )}
      </Page>
    )
  }

  const parcel = order.orderType === 'PARCEL'
  const online = order.paymentMethod === 'ONLINE'
  const awaitingPayment = order.status === 'AWAITING_PAYMENT'

  return (
    <Page>
      <Header>
        <div>
          <Meta>
            <span>{t('track.title', { number: order.orderNumber })}</span>
            <span>{parcel ? t('place.parcel') : locationLabel}</span>
            {parcel && <span>{restaurant.name}</span>}
            <PaidTag order={order} />
          </Meta>
          <Headline>
            {page.lapsed ? t('track.unpaidTitle') : parcel && order.status === 'COMPLETED' ? t('parcel.done') : t(`track.headline.${order.status}`)}
          </Headline>
          {page.waiting && order.prepMinutes != null && order.prepMinutes > 0 && (
            <Hint>{t('track.prep', { count: order.prepMinutes })}</Hint>
          )}
          {!page.over && (
            <Hint role="status">{t(page.live ? 'track.live' : 'track.reconnecting')}</Hint>
          )}
          {page.completed && !parcel && <Hint>{t('track.finishedHint')}</Hint>}
        </div>
        {!page.over && !parcel && <CallWaiterButton />}
      </Header>

      <Columns>
        <Column>
          {page.lapsed && (
            <Notice
              tone="warning"
              action={
                <Button size="sm" onClick={page.goCart}>
                  {t('track.unpaidRetry')}
                </Button>
              }
            >
              {t('track.unpaidHint', { number: order.orderNumber })}
            </Notice>
          )}
          {page.dead && !page.lapsed && (
            <Notice
              tone="danger"
              title={page.reason ? t('track.reason', { reason: page.reason }) : undefined}
            >
              {t(parcel ? 'parcel.rejectedHint' : 'track.rejectedHint')}
              {order.paymentStatus !== 'UNPAID' &&
                ` ${t('track.rejectedPaid', { number: order.orderNumber })}`}
            </Notice>
          )}
          {awaitingPayment && (
            <PayOnline
              order={order}
              venueName={restaurant.name}
              currency={restaurant.currency}
              onPayAtCounter={page.goCart}
            />
          )}

          {page.completed && page.reviewsOn && (
            <ReviewForm
              submitted={page.reviewSubmitted}
              loading={page.reviewLoading}
              error={page.reviewError}
              onSubmit={page.submitReview}
            />
          )}

          {parcel && !page.dead && (
            <Card title={t('parcel.pickup')}>
              <Divided>
                <Note>
                  {order.pickupAt
                    ? t('parcel.at', {
                        when: `${formatDate(order.pickupAt)}, ${formatTime(order.pickupAt)}`,
                      })
                    : t('parcel.asap')}
                </Note>
                {order.customer && (
                  <Note>
                    {[order.customer.name, order.customer.contactNumber].filter(Boolean).join(', ')}
                  </Note>
                )}
                {order.pickupNote && <Note>{order.pickupNote}</Note>}
                {restaurant.parcel?.pickupInstructions && (
                  <Note>{restaurant.parcel.pickupInstructions}</Note>
                )}
                {!online && <Note>{t('parcel.payHint')}</Note>}
              </Divided>
            </Card>
          )}

          <Card title={t('track.timeline')}>
            <OrderTimeline order={order} />
          </Card>

          {page.waiting && (
            <Card title={t('wait.title')}>
              <Divided>
                <WaitFacts />
                <WaitGamesRow onPick={page.playGame} />
              </Divided>
            </Card>
          )}
        </Column>

        <Column>
          <Card title={t('track.items')}>
            <Divided>
              <OrderLines items={order.items} currency={restaurant.currency} />
              {order.notes && <Note>{t('track.note', { note: order.notes })}</Note>}
              <BillLines
                currency={restaurant.currency}
                taxLabel={restaurant.taxLabel}
                subtotal={order.subtotal}
                discount={order.discount}
                serviceCharge={order.serviceCharge}
                tax={order.tax}
                total={order.total}
              />
            </Divided>
          </Card>

          <Actions>
            {page.canAddMore && (
              <Button fullWidth onClick={page.goMenu}>
                {t('track.addMore')}
              </Button>
            )}
            {page.dead && !page.lapsed && (
              <Button fullWidth onClick={page.goMenu}>
                {t('track.backToMenu')}
              </Button>
            )}
            {page.canReorder && (
              <Button variant="outline" fullWidth onClick={() => page.reorder(order)}>
                {t('track.reorder')}
              </Button>
            )}
            {!awaitingPayment && !page.dead && (
              <Button variant="outline" fullWidth onClick={page.openReceipt}>
                {t('track.receipt')}
              </Button>
            )}
            {page.completed && !parcel && (
              <Button variant="ghost" fullWidth onClick={page.askToLeave}>
                {t('welcome.endSession')}
              </Button>
            )}
          </Actions>

          {restaurant.upiVpa && !online && !page.dead && !['PENDING', 'PLACED'].includes(order.status) && (
            <UpiPay
              vpa={restaurant.upiVpa}
              payeeName={restaurant.upiPayeeName}
              amount={order.total}
              currency={restaurant.currency}
              orderNumber={order.orderNumber}
            />
          )}

          <VenueFollow restaurant={restaurant} />
        </Column>
      </Columns>

      {page.waiting && page.game === 'catch' && <WaitGame onClose={page.closeGame} />}
      {page.waiting && page.game === 'spice' && <WaitSpiceSnap onClose={page.closeGame} />}

      <ThermalReceiptModal
        open={page.receiptOpen}
        onClose={page.closeReceipt}
        order={order}
        restaurant={restaurant}
      />

      <ConfirmDialog
        open={page.leaving}
        title={t('welcome.endSessionTitle')}
        message={t('welcome.endSessionHint')}
        confirmLabel={t('welcome.endSession')}
        loading={page.leave.isPending}
        onClose={page.stay}
        onConfirm={() => page.leave.mutate()}
      />
    </Page>
  )
}
