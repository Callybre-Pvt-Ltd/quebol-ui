import { guestOrderStore } from '@/lib/customer/guest-order-store'
import { guestTokenStore, setActiveGuestVenue } from '@/lib/customer/guest-token'
import { orderAttemptStore } from '@/lib/customer/order-attempt-store'
import { sessionStore } from '@/lib/customer/session-store'

const cartKey = (restaurantId: string) => `aahaar.cart.${restaurantId}`

/**
 * Wipe seating-tied cart and open-order pointers once a ticket is closed.
 *
 * The guest profile stays on this phone so "back to menu" can recreate the
 * named table session without asking for name and number again. The session's
 * token does not: it authorises the visit that just ended, and a credential
 * outliving what it authorises is the whole class of bug this model exists to
 * close. The next visit scans the sticker and gets a new one.
 */
export function clearTableState(restaurantId: string): void {
  sessionStore.clear(restaurantId)
  guestTokenStore.clear(restaurantId)
  setActiveGuestVenue(null)
  guestOrderStore.clear(restaurantId)
  orderAttemptStore.clear(restaurantId)
  try {
    window.localStorage.removeItem(cartKey(restaurantId))
  } catch {
    // Blocked storage — nothing to clear.
  }
}
