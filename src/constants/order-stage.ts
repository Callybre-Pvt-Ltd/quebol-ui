import type { Order, OrderStatus } from '@/types/order'

/** One tap forward from each stage. Mirrors STATUS_TRANSITIONS on the API. */
const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  PENDING: 'ACCEPTED',
  ACCEPTED: 'PREPARING',
  PREPARING: 'READY',
  READY: 'SERVED',
  SERVED: 'COMPLETED',
}

const NEXT_PARCEL: Partial<Record<OrderStatus, OrderStatus>> = {
  PLACED: 'ACCEPTED',
  ACCEPTED: 'PREPARING',
  PREPARING: 'PACKING',
  PACKING: 'READY_FOR_PICKUP',
  READY_FOR_PICKUP: 'PICKED_UP',
  PICKED_UP: 'COMPLETED',
}

export function nextStatus(order: Pick<Order, 'orderType' | 'status'>): OrderStatus | undefined {
  return (order.orderType === 'PARCEL' ? NEXT_PARCEL : NEXT_STATUS)[order.status]
}

export const OPEN_STATUSES: OrderStatus[] = [
  'PENDING',
  'ACCEPTED',
  'PREPARING',
  'READY',
  'SERVED',
  'PLACED',
  'PACKING',
  'READY_FOR_PICKUP',
  'PICKED_UP',
]

export const CLOSED_STATUSES: OrderStatus[] = ['COMPLETED', 'REJECTED', 'CANCELLED']

/** Before anybody has acted on it. After that the honest way out is to cancel, with a reason. */
export function canReject(status: OrderStatus): boolean {
  return status === 'PENDING' || status === 'PLACED'
}

export function canCancel(status: OrderStatus): boolean {
  return ['ACCEPTED', 'PREPARING', 'READY', 'PACKING', 'READY_FOR_PICKUP'].includes(status)
}

export function isOpen(status: OrderStatus): boolean {
  return OPEN_STATUSES.includes(status)
}
