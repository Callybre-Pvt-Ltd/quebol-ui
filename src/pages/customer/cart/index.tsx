import { ArrowLeft, UtensilsCrossed } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { CartBill } from '@/components/customer/cart-bill'
import { CartLineItem } from '@/components/customer/cart-line-item'
import { FoodDetailsSheet } from '@/components/customer/food-details-sheet'
import { OrderLines } from '@/components/customer/order-lines'
import { OrderingNotice } from '@/components/customer/ordering-notice'
import { ParcelCheckout } from '@/components/customer/parcel-checkout'
import { PayChoice } from '@/components/customer/pay-choice'
import { UpsellRow } from '@/components/customer/upsell-row'
import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { TextArea, TextField } from '@/components/global/field'
import { IconButton } from '@/components/global/icon-button'
import { Notice } from '@/components/global/notice'

import { ORDER_NOTE_LIMIT, useCartPage } from './helper'
import {
  Column,
  Columns,
  CouponNote,
  CouponRow,
  Header,
  HeaderText,
  Hint,
  Lines,
  Page,
  PlaceBar,
  Subtitle,
  Title,
} from './styled'

export function CartPage() {
  const { t } = useTranslation(['guest', 'common'])
  const page = useCartPage()
  const { cart, bill, restaurant, addingTo, sheet, landedOrder } = page
  const { currency } = restaurant

  const alreadyOn = addingTo && (
    <Card
      title={t('cart.alreadyOn', { number: addingTo.orderNumber })}
      actions={
        <Button size="sm" variant="ghost" onClick={() => page.goTrack(addingTo.id)}>
          {t('watch.see')}
        </Button>
      }
    >
      <OrderLines items={addingTo.items} currency={currency} />
    </Card>
  )

  return (
    <Page>
      <Header>
        <IconButton
          type="button"
          tone="ghost"
          label={t('common:actions.back')}
          icon={<ArrowLeft aria-hidden />}
          onClick={page.goMenu}
        />
        <HeaderText>
          <Title>{t(page.isParcel ? 'parcel.cartTitle' : 'cart.title')}</Title>
          <Subtitle>{restaurant.name}</Subtitle>
        </HeaderText>
        <Badge tone={page.isParcel ? 'brand' : 'neutral'}>
          {page.isParcel ? t('place.parcel') : page.locationLabel}
        </Badge>
      </Header>

      {cart.count === 0 ? (
        <Column>
          <EmptyState
            icon={UtensilsCrossed}
            title={t('cart.empty')}
            hint={t(addingTo ? 'cart.emptyOpenHint' : 'cart.emptyHint')}
            action={<Button onClick={page.goMenu}>{t('cart.browse')}</Button>}
          />
          {alreadyOn}
        </Column>
      ) : (
        <Columns>
          <Column>
            {page.block && <OrderingNotice block={page.block} />}
            {landedOrder && (
              <Notice tone="warning">
                {t('cart.earlierLanded', { number: landedOrder.orderNumber })}
              </Notice>
            )}
            {addingTo && <Hint>{t('cart.addingTo', { number: addingTo.orderNumber })}</Hint>}
            {bill.blockedCount > 0 && (
              <Notice
                tone="warning"
                title={t('cart.blockedTitle', { count: bill.blockedCount })}
                action={
                  <Button size="sm" variant="outline" onClick={page.removeBlocked}>
                    {t('cart.removeBlocked')}
                  </Button>
                }
              >
                {t('cart.blockedHint')}
              </Notice>
            )}

            <Lines>
              {cart.lines.map((line, index) => (
                <CartLineItem
                  key={line.lineId}
                  line={line}
                  quoted={bill.lineAt(index)}
                  currency={currency}
                  onIncrement={() => cart.increment(line.lineId)}
                  onDecrement={() => cart.decrement(line.lineId)}
                  onRemove={() => page.remove(line, index)}
                  onEdit={() => sheet.openLine(line)}
                />
              ))}
            </Lines>

            <UpsellRow
              slug={page.slug}
              currency={currency}
              itemsById={page.itemsById}
              onAdd={page.addSuggestion}
            />

            <TextArea
              label={t('cart.orderNotes')}
              placeholder={t('cart.orderNotesPlaceholder')}
              rows={2}
              maxLength={ORDER_NOTE_LIMIT}
              value={cart.orderNotes}
              onChange={(event) => cart.setOrderNotes(event.target.value)}
            />

            {alreadyOn}
          </Column>

          <Column $sticky>
            {page.canUseCoupon && (
              <Card title={t('cart.coupon')}>
                <CouponRow
                  onSubmit={(event) => {
                    event.preventDefault()
                    page.applyCoupon()
                  }}
                >
                  <TextField
                    aria-label={t('cart.coupon')}
                    placeholder={t('cart.couponPlaceholder')}
                    autoCapitalize="characters"
                    autoComplete="off"
                    maxLength={32}
                    value={page.couponInput}
                    disabled={page.couponSaved !== null}
                    onChange={(event) => page.setCouponInput(event.target.value)}
                  />
                  {cart.couponCode && !page.couponPending ? (
                    <Button type="button" variant="outline" onClick={page.clearCoupon}>
                      {t('cart.couponClear')}
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      variant="outline"
                      loading={page.couponPending}
                      disabled={!page.couponInput.trim()}
                    >
                      {t('cart.couponApply')}
                    </Button>
                  )}
                </CouponRow>
                {page.couponSaved && (
                  <CouponNote $good role="status">
                    {t('cart.couponApplied', {
                      code: cart.couponCode,
                      amount: page.couponSaved,
                    })}
                  </CouponNote>
                )}
                {page.couponProblem && (
                  <CouponNote $good={false} role="alert">
                    {page.couponProblem}
                  </CouponNote>
                )}
              </Card>
            )}

            {page.isParcel && <ParcelCheckout parcel={page.parcel} />}

            {page.canChoosePayment && (
              <Card title={t('cart.payTitle')}>
                <PayChoice
                  value={page.paymentMethod}
                  disabled={page.placing}
                  onChange={page.setPaymentMethod}
                />
              </Card>
            )}

            <Card title={t('cart.bill')}>
              {page.sessionEnded ? (
                <Hint>{t('cart.noSession')}</Hint>
              ) : (
                <CartBill bill={bill} currency={currency} shortBy={page.shortBy} />
              )}
            </Card>

            <PlaceBar>
              {page.failure && (
                <Notice tone="danger" title={t('cart.failedTitle')}>
                  {page.failure}
                </Notice>
              )}
              <Button
                size="lg"
                fullWidth
                loading={page.placing}
                disabled={!page.canPlace}
                onClick={page.place}
              >
                {page.placeLabel}
              </Button>
              {!page.canChoosePayment && !page.payOnlineOnly && (
                <Hint>{t(page.isParcel ? 'parcel.payHint' : 'cart.payCounterHint')}</Hint>
              )}
            </PlaceBar>
          </Column>
        </Columns>
      )}

      {sheet.target && (
        <FoodDetailsSheet
          key={sheet.target.lineId ?? sheet.target.item.id}
          target={sheet.target}
          currency={currency}
          onClose={sheet.close}
          onConfirm={sheet.confirm}
        />
      )}
    </Page>
  )
}
