import type { PlatformStatus } from '@/types/platform'
import type { NotAcceptingReason, PublicRestaurant } from '@/types/restaurant'

export interface OrderingBlock {
  reason: NotAcceptingReason
  /** The venue's or the platform's own words, when they left any. */
  note: string | null
  until: string | null
}

/** Why this venue is not taking orders right now, or null when it is. */
export function orderingBlock(
  restaurant: PublicRestaurant,
  platform: PlatformStatus | null,
  now: number,
): OrderingBlock | null {
  if (platform?.maintenanceMode) {
    return { reason: 'MAINTENANCE', note: platform.maintenanceMessage || null, until: null }
  }
  if (restaurant.acceptingOrders || !restaurant.notAcceptingReason) return null
  const until = restaurant.closedUntil
  // A temporary closure lifts by itself, and this answer can be a minute old.
  if (
    restaurant.notAcceptingReason === 'TEMPORARILY_CLOSED' &&
    until &&
    new Date(until).getTime() <= now
  ) {
    return null
  }
  return { reason: restaurant.notAcceptingReason, note: restaurant.orderingPausedNote, until }
}
