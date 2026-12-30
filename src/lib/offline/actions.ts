/**
 * The actions a floor can take with no connection, and how they replay.
 *
 * Deliberately narrow. Advancing a ticket, acknowledging a waiter call and
 * marking a dish sold out are all *absolute* — they name the end state — so
 * replaying one an hour later still does the right thing.
 *
 * Guests placing orders is **not** here on purpose: prices, stock and offers are
 * settled on the server, and an order queued on a phone in a dead spot could be
 * priced against a menu that has since changed. Better to tell the guest the
 * order did not go through than to take money for the wrong total.
 */

import { ordersApi } from '@/lib/api/orders'
import { waiterApi } from '@/lib/api/waiter'
import { offlineQueue } from '@/lib/offline/queue'
import { registerSender } from '@/lib/offline/sync'
import type { OrderStatus } from '@/types/order'

registerSender('order-status', async (action) => {
  const { orderId, status } = action.payload as { orderId: string; status: OrderStatus }
  await ordersApi.advance(orderId, status)
})

registerSender('waiter-ack', async (action) => {
  const { restaurantId, callId } = action.payload as { restaurantId: string; callId: string }
  await waiterApi.ack(restaurantId, callId)
})

export async function queueOrderStatus(
  orderId: string,
  status: OrderStatus,
  label: string,
): Promise<void> {
  await offlineQueue.add({
    kind: 'order-status',
    payload: { orderId, status },
    label,
  })
}

export async function queueWaiterAck(
  restaurantId: string,
  callId: string,
  label: string,
): Promise<void> {
  await offlineQueue.add({
    kind: 'waiter-ack',
    payload: { restaurantId, callId },
    label,
  })
}
