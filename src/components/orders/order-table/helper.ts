import type { Order } from '@/types/order'

export function itemSummary(order: Order): string {
  return order.items.map((item) => `${item.quantity}× ${item.nameSnapshot}`).join(', ')
}
