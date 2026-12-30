import { isOpen } from '@/constants/order-stage'
import { useNow } from '@/hooks/global/use-now/helper'
import type { Order, OrderItem } from '@/types/order'

/** Lines past this are counted, not listed. The drawer has them all. */
const MAX_LINES = 8

export function itemExtras(item: OrderItem): string {
  return [item.variantSnapshot?.name, ...(item.addonSnapshot ?? []).map((addon) => addon.name)]
    .filter(Boolean)
    .join(', ')
}

export function minutesSince(iso: string, now: number): number {
  return Math.max(0, Math.floor((now - new Date(iso).getTime()) / 60_000))
}

export function useOrderCard(order: Order) {
  const now = useNow()
  const open = isOpen(order.status)
  const waited = minutesSince(order.createdAt, now)
  const cooking = open && !['READY', 'SERVED', 'READY_FOR_PICKUP', 'PICKED_UP'].includes(order.status)
  return {
    open,
    waited,
    late: cooking && order.prepMinutes !== null && waited > order.prepMinutes,
    lines: order.items.slice(0, MAX_LINES),
    hiddenLines: Math.max(0, order.items.length - MAX_LINES),
    units: order.items.reduce((sum, item) => sum + item.quantity, 0),
  }
}
