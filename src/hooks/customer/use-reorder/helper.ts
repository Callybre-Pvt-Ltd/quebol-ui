import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { useCustomerContext } from '@/hooks/customer/context'
import { useGuestMenu } from '@/hooks/customer/use-guest-menu/helper'
import { useCart } from '@/lib/cart/cart-context'
import { customerPath } from '@/lib/customer/paths'
import { toast } from '@/lib/notify/toast'
import type { Order, OrderItem } from '@/types/order'
import { isOrderable, unmetGroup } from '@/utils/customer/dish'

/** Puts an earlier order back in the cart, leaving out what can no longer be had. */
export function useReorder() {
  const { t } = useTranslation('guest')
  const { slug, tableNumber, roomNumber } = useCustomerContext()
  const navigate = useNavigate()
  const cart = useCart()
  const { itemsById, query } = useGuestMenu(slug)

  const addAgain = (ordered: OrderItem): boolean => {
    const item = ordered.menuItemId ? itemsById.get(ordered.menuItemId) : undefined
    if (!item || !isOrderable(item)) return false
    const variantId = ordered.variantSnapshot?.id ?? null
    const addonIds = (ordered.addonSnapshot ?? []).map((addon) => addon.id)
    const stillOffered =
      (variantId === null
        ? item.variants.length === 0
        : item.variants.some((variant) => variant.id === variantId)) &&
      addonIds.every((id) => item.addons.some((addon) => addon.id === id && addon.isAvailable)) &&
      unmetGroup(item, addonIds) === null
    if (!stillOffered) return false
    cart.addItem(item, {
      variantId,
      addonIds,
      notes: ordered.notes,
      quantity: ordered.quantity,
    })
    return true
  }

  return {
    ready: query.isSuccess,
    reorder: (order: Order) => {
      const missing = order.items.filter((entry) => !addAgain(entry))
      if (missing.length === order.items.length) {
        toast.error(t('track.reorderNone'))
        return
      }
      if (missing.length > 0) {
        const names = missing.map((entry) => entry.nameSnapshot).join(', ')
        toast.info(t('track.reorderSome', { names }))
      } else {
        toast.success(t('track.reordered'))
      }
      navigate(customerPath(slug, '/cart', tableNumber, roomNumber))
    },
  }
}
