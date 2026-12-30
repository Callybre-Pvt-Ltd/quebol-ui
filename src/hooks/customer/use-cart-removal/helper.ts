import { useTranslation } from 'react-i18next'

import { useCart } from '@/lib/cart/cart-context'
import type { CartLine } from '@/lib/cart/lines'
import { toast } from '@/lib/notify/toast'

/** Takes a dish out of the cart at once and offers the way back. */
export function useCartRemoval() {
  const { t } = useTranslation('guest')
  const cart = useCart()

  return (line: CartLine, index: number) => {
    cart.removeLine(line.lineId)
    toast.info(t('cart.removed', { name: line.item.name }), {
      label: t('cart.undo'),
      run: () => cart.restoreLine(line, index),
    })
  }
}
