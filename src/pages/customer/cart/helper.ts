import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { minimumShortfall } from '@/components/customer/cart-bill/helper'
import { useCustomerContext } from '@/hooks/customer/context'
import { useCartRemoval } from '@/hooks/customer/use-cart-removal/helper'
import { useDishSheet } from '@/hooks/customer/use-dish-sheet/helper'
import { useGuestMenu } from '@/hooks/customer/use-guest-menu/helper'
import { useOpenOrder } from '@/hooks/customer/use-open-order/helper'
import { isSessionError, usePlaceOrder } from '@/hooks/customer/use-place-order/helper'
import { useParcelCheckout } from '@/hooks/customer/use-parcel-checkout/helper'
import { useQuote } from '@/hooks/customer/use-quote/helper'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { ApiRequestError } from '@/lib/api/client'
import { useCart } from '@/lib/cart/cart-context'
import { customerPath } from '@/lib/customer/paths'
import type { MenuItem } from '@/types/menu'
import type { PaymentMethod } from '@/types/order'
import { itemHasOptions } from '@/utils/customer/dish'
import { errorMessage } from '@/utils/error-message'
import { formatMoney } from '@/utils/format'

export const ORDER_NOTE_LIMIT = 500

export function useCartPage() {
  const { t } = useTranslation('guest')
  const { restaurant, slug, tableNumber, roomNumber, block, isParcel, locationLabel } =
    useCustomerContext()
  const { features } = usePlatformStatus()
  const navigate = useNavigate()
  const cart = useCart()
  const sheet = useDishSheet()
  const remove = useCartRemoval()
  const { itemsById } = useGuestMenu(slug)
  const { order: latestOrder } = useOpenOrder(restaurant.id)
  // A parcel is always its own order, with its own pickup.
  const openOrder = isParcel ? null : latestOrder
  const parcel = useParcelCheckout()
  // A bill that is already paid never grows, so the next round is a new ticket.
  const addingTo = openOrder?.paymentMethod === 'COUNTER' ? openOrder : null

  const [chosenMethod, setChosenMethod] = useState<PaymentMethod>('COUNTER')
  const payOnlineOnly = isParcel && restaurant.parcel?.payAtPickup === false
  const canChoosePayment =
    restaurant.onlinePaymentsEnabled && features.onlinePayments && !addingTo && !payOnlineOnly
  const paymentMethod = payOnlineOnly ? 'ONLINE' : canChoosePayment ? chosenMethod : 'COUNTER'

  const [couponInput, setCouponInput] = useState(cart.couponCode ?? '')
  const couponCode = addingTo || !features.offers ? null : cart.couponCode
  const bill = useQuote(slug, couponCode, parcel.details?.pickupAt)
  const { quote } = bill
  const couponOk = Boolean(couponCode && bill.settled && quote && !quote.couponErrorCode)
  const couponProblem =
    couponCode && bill.settled && quote?.couponErrorCode
      ? errorMessage(new ApiRequestError(quote.couponErrorCode, quote.couponError ?? '', 422))
      : undefined

  const order = usePlaceOrder({
    couponCode: couponOk ? couponCode : null,
    paymentMethod,
    openOrder,
    parcel: parcel.details,
  })
  const shortBy = minimumShortfall(quote, openOrder)
  // Without a check-in there is no bill to be had, but placing leads back to the scan.
  const sessionEnded = isSessionError(bill.error)
  const billReady =
    bill.settled && bill.blockedCount === 0 && quote !== null && quote.meetsMinimum

  const failure = (() => {
    const { error } = order
    if (!error) return null
    if (isSessionError(error)) return t('cart.noSession')
    if (error instanceof ApiRequestError && error.status > 0 && error.status < 500) {
      return errorMessage(error)
    }
    return t(navigator.onLine ? 'cart.unsure' : 'cart.offline')
  })()

  const go = (path: string) => navigate(customerPath(slug, path, tableNumber, roomNumber))

  return {
    restaurant,
    slug,
    block,
    cart,
    bill,
    shortBy,
    sessionEnded,
    itemsById,
    sheet,
    remove,
    addingTo,
    removeBlocked: () =>
      cart.lines.forEach((line, index) => {
        if (bill.lineAt(index)?.available === false) cart.removeLine(line.lineId)
      }),
    addSuggestion: (item: MenuItem) =>
      itemHasOptions(item) ? sheet.openItem(item) : cart.addItem(item),
    canUseCoupon: features.offers && !addingTo,
    couponInput,
    setCouponInput: (value: string) => setCouponInput(value.toUpperCase()),
    applyCoupon: () => cart.setCouponCode(couponInput.trim() || null),
    clearCoupon: () => {
      cart.setCouponCode(null)
      setCouponInput('')
    },
    couponPending: Boolean(couponCode) && !bill.settled && !bill.failed,
    couponProblem,
    couponSaved: couponOk && quote ? formatMoney(quote.discount, restaurant.currency) : null,
    canChoosePayment,
    paymentMethod,
    setPaymentMethod: setChosenMethod,
    isParcel,
    locationLabel,
    parcel,
    payOnlineOnly,
    canPlace: block === null && parcel.ready && (billReady || sessionEnded),
    placeLabel: t(
      order.placing
        ? 'cart.placing'
        : addingTo
          ? 'cart.addToOrder'
          : paymentMethod === 'ONLINE'
            ? 'cart.placeAndPay'
            : 'cart.place',
    ),
    placing: order.placing,
    place: () => {
      if (isParcel) parcel.remember()
      order.place()
    },
    failure,
    landedOrder: order.landedOrder,
    goMenu: () => go('/menu'),
    goTrack: (orderId: string) => go(`/track/${orderId}`),
  }
}
