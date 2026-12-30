import { useState } from 'react'

import { useCart } from '@/lib/cart/cart-context'
import type { AddToCartInput, CartLine } from '@/lib/cart/lines'
import type { MenuItem } from '@/types/menu'

export interface DishTarget {
  item: MenuItem
  /** What the sheet opens on: the portion picked on the card, or a whole cart line. */
  start: AddToCartInput
  /** Set when the sheet changes a line that is already in the cart. */
  lineId: string | null
}

/** One dish sheet for both adding from the menu and editing from the cart. */
export function useDishSheet() {
  const cart = useCart()
  const [target, setTarget] = useState<DishTarget | null>(null)
  const close = () => setTarget(null)

  return {
    target,
    close,
    openItem: (item: MenuItem, variantId: string | null = null) =>
      setTarget({ item, start: { variantId }, lineId: null }),
    openLine: (line: CartLine) =>
      setTarget({
        item: line.item,
        start: {
          variantId: line.variantId,
          addonIds: line.addonIds,
          notes: line.notes,
          quantity: line.quantity,
        },
        lineId: line.lineId,
      }),
    confirm: (input: AddToCartInput) => {
      if (!target) return
      if (target.lineId) cart.editLine(target.lineId, target.item, input)
      else cart.addItem(target.item, input)
      close()
    },
  }
}
