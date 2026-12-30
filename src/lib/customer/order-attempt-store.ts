import type { Order } from '@/types/order'

const key = (restaurantId: string) => `quebol.order-attempt.${restaurantId}`

/**
 * An order that was sent and never answered.
 *
 * The request may have reached the kitchen even though the reply did not reach
 * the phone. Keeping its key means sending the same basket again, even after a
 * reload, is recognised by the server as the same order rather than a second one.
 */
export interface OrderAttempt {
  key: string
  /** What was in the request. A different basket is a different order. */
  signature: string
  /** Dishes already on the open ticket when it was sent, to tell whether it arrived. */
  dishesBefore: number
}

export function dishesOn(order: Order | null | undefined): number {
  return order?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0
}

export const orderAttemptStore = {
  get(restaurantId: string): OrderAttempt | null {
    try {
      const raw = localStorage.getItem(key(restaurantId))
      return raw ? (JSON.parse(raw) as OrderAttempt) : null
    } catch {
      return null
    }
  },
  set(restaurantId: string, attempt: OrderAttempt) {
    try {
      localStorage.setItem(key(restaurantId), JSON.stringify(attempt))
    } catch {
      // Blocked storage: the key still lives in memory for this visit.
    }
  },
  clear(restaurantId: string) {
    try {
      localStorage.removeItem(key(restaurantId))
    } catch {
      // Nothing to clear.
    }
  },
}
