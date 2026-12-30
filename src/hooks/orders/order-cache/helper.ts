import type { QueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/lib/query/keys'
import type { Page } from '@/types/common'
import type { Order, OrderEvent } from '@/types/order'

function isOrderPage(value: unknown): value is Page<Order> {
  return Boolean(value && typeof value === 'object' && Array.isArray((value as Page<Order>).items))
}

function patchOrderLists(
  queryClient: QueryClient,
  restaurantId: string,
  updater: (items: Order[]) => Order[],
) {
  queryClient.setQueriesData({ queryKey: ['orders', restaurantId] }, (current) => {
    if (!isOrderPage(current)) return current
    return { ...current, items: updater(current.items) }
  })
}

export function applyOrder(queryClient: QueryClient, restaurantId: string, order: Order) {
  queryClient.setQueryData(queryKeys.order(order.id), order)
  patchOrderLists(queryClient, restaurantId, (items) => {
    const index = items.findIndex((item) => item.id === order.id)
    if (index === -1) return items
    const next = [...items]
    next[index] = { ...items[index], ...order }
    return next
  })
}

export function applyEvent(queryClient: QueryClient, restaurantId: string, event: OrderEvent) {
  queryClient.setQueryData(queryKeys.order(event.orderId), (current: Order | undefined) => {
    if (!current) return current
    return { ...current, status: event.status, updatedAt: event.updatedAt }
  })
  patchOrderLists(queryClient, restaurantId, (items) =>
    items.map((item) =>
      item.id === event.orderId
        ? { ...item, status: event.status, updatedAt: event.updatedAt }
        : item,
    ),
  )
}
