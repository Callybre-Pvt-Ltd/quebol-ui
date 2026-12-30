import { useState } from 'react'

const KEEP = 8
const key = (restaurantId: string) => `quebol.recent-dishes.${restaurantId}`

function read(restaurantId: string): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key(restaurantId)) ?? '[]')
    return Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

/** Dishes this phone opened, newest first. Kept on the device and sent nowhere. */
export function useRecentDishes(restaurantId: string) {
  // The row shows what was seen before this visit to the menu, so it does not
  // reshuffle under the guest's thumb while they browse.
  const [shown] = useState(() => read(restaurantId))

  const remember = (itemId: string) => {
    const next = [itemId, ...read(restaurantId).filter((id) => id !== itemId)].slice(0, KEEP)
    try {
      localStorage.setItem(key(restaurantId), JSON.stringify(next))
    } catch {
      // Blocked storage: the row simply stays empty.
    }
  }

  return { recentIds: shown, remember }
}
