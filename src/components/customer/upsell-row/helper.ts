import { useCart } from '@/lib/cart/cart-context'
import type { MenuItem } from '@/types/menu'
import { isOrderable } from '@/utils/customer/dish'

const MAX_SUGGESTIONS = 3

/**
 * Suggestions for what is already in the cart, minus anything the diner has
 * added or the kitchen cannot serve now. Saved pairings only, and they arrive
 * with the menu, so nothing is asked of the server here.
 */
export function useCartUpsells(itemsById: Map<string, MenuItem>): MenuItem[] {
  const { lines } = useCart()
  const inCart = new Set(lines.map((line) => line.item.id))
  const ids = new Set([...inCart].flatMap((id) => itemsById.get(id)?.upsellItemIds ?? []))
  return [...ids]
    .filter((id) => !inCart.has(id))
    .map((id) => itemsById.get(id))
    .filter((item): item is MenuItem => item !== undefined && isOrderable(item))
    .slice(0, MAX_SUGGESTIONS)
}
