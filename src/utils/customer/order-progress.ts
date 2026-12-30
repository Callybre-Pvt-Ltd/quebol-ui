import type { Order, OrderStatus, OrderStatusHistoryEntry } from '@/types/order'

const PATH: OrderStatus[] = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'SERVED', 'COMPLETED']

const PARCEL_PATH: OrderStatus[] = [
  'PLACED',
  'ACCEPTED',
  'PREPARING',
  'PACKING',
  'READY_FOR_PICKUP',
  'PICKED_UP',
  'COMPLETED',
]

export type StepState = 'done' | 'current' | 'upcoming'

export interface ProgressStep {
  status: OrderStatus
  state: StepState
  /** When it happened, from the order's own history. Null if it was passed over. */
  at: string | null
}

export function isDead(status: OrderStatus | undefined): boolean {
  return status === 'REJECTED' || status === 'CANCELLED'
}

/** Nothing about this order will change any more. */
export function isOver(order: Order | undefined): boolean {
  return order !== undefined && (order.status === 'COMPLETED' || isDead(order.status))
}

/**
 * Nobody paid in time. It never reached the kitchen, so the kitchen did not turn
 * it away, and the guest may still want what is in their cart.
 */
export function isLapsed(order: Order | undefined): boolean {
  return (
    order !== undefined &&
    isDead(order.status) &&
    order.paymentMethod === 'ONLINE' &&
    order.paymentStatus === 'UNPAID'
  )
}

function lastEntry(order: Order, status: OrderStatus): OrderStatusHistoryEntry | undefined {
  return (order.statusHistory ?? []).findLast((entry) => entry.newStatus === status)
}

/** The transition that closed a rejected or cancelled order, once history has it. */
export function closingEntry(order: Order): OrderStatusHistoryEntry | undefined {
  return isDead(order.status) ? lastEntry(order, order.status) : undefined
}

/** The order's path so far and, while it is still moving, what comes next. */
export function orderProgress(order: Order): ProgressStep[] {
  const steps = order.orderType === 'PARCEL' ? PARCEL_PATH : PATH
  const path: OrderStatus[] =
    order.paymentMethod === 'ONLINE' ? ['AWAITING_PAYMENT', ...steps] : steps
  const at = (status: OrderStatus) => lastEntry(order, status)?.createdAt ?? null

  if (isDead(order.status)) {
    return [...path.filter((status) => at(status) !== null), order.status].map((status) => ({
      status,
      state: status === order.status ? 'current' : 'done',
      at: at(status),
    }))
  }

  const reached = path.indexOf(order.status)
  return path.map((status, index) => {
    const done = index < reached || order.status === 'COMPLETED'
    const state: StepState = done ? 'done' : index === reached ? 'current' : 'upcoming'
    return { status, state, at: state === 'upcoming' ? null : at(status) }
  })
}
