import { minimumShortfall } from '@/components/customer/cart-bill/helper'
import { useCustomerContext } from '@/hooks/customer/context'
import { useCartRemoval } from '@/hooks/customer/use-cart-removal/helper'
import { useOpenOrder } from '@/hooks/customer/use-open-order/helper'
import { useQuote } from '@/hooks/customer/use-quote/helper'
import { useCart } from '@/lib/cart/cart-context'

export function useCartPanel(slug: string, restaurantId: string) {
  const cart = useCart()
  const { isParcel } = useCustomerContext()
  const openOrder = useOpenOrder(restaurantId)
  const order = isParcel ? null : openOrder.order
  const addingToOrder = order?.paymentMethod === 'COUNTER'
  const bill = useQuote(slug, addingToOrder ? null : cart.couponCode)
  return {
    cart,
    bill,
    shortBy: minimumShortfall(bill.quote, order),
    remove: useCartRemoval(),
  }
}
