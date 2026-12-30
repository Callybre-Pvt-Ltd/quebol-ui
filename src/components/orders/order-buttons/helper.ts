import type { TFunction } from 'i18next'

import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import { canCancel, isOpen } from '@/constants/order-stage'
import type { Order } from '@/types/order'

export function menuItems(order: Order, mayCancel: boolean, t: TFunction): ActionMenuItem[] {
  const { status, orderType } = order
  const items: ActionMenuItem[] = []
  // A small counter does not walk every stage. The server still records each hop.
  if (orderType !== 'PARCEL' && isOpen(status) && status !== 'SERVED') {
    items.push({ id: 'complete', label: t('orders:completeNow') })
  }
  if (mayCancel && canCancel(status)) {
    items.push({ id: 'cancel', label: t('orders:cancel'), danger: true })
  }
  return items
}
