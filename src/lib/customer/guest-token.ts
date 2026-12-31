/**
 * The secret that says this device is the one that checked in.
 *
 * Issued once, at check-in, and never again — the server stores only a hash, so
 * a device that loses this has to scan the sticker again. That is the correct
 * outcome: a browser that cannot prove it was ever at the table should not be
 * able to speak for it.
 *
 * sessionStorage, not localStorage, and never the URL. A token in an address bar
 * is a token in history, in a referrer header, and in whatever the guest pastes
 * into a chat to show a friend the menu.
 */
const key = (restaurantId: string) => `quebol.guest.${restaurantId}`

const ACTIVE_VENUE_KEY = 'quebol.guest.active_venue'

let activeRestaurantId: string | null = null

export const guestTokenStore = {
  get(restaurantId: string): string | null {
    try {
      return (
        sessionStorage.getItem(key(restaurantId)) ?? localStorage.getItem(key(restaurantId))
      )
    } catch {
      return null
    }
  },
  /** `keep` survives the tab: a parcel is followed for hours, from anywhere. */
  set(restaurantId: string, token: string, keep = false) {
    try {
      localStorage.removeItem(key(restaurantId))
      if (keep) localStorage.setItem(key(restaurantId), token)
      sessionStorage.setItem(key(restaurantId), token)
    } catch {
      // Storage blocked. The visit still works until the tab is reloaded.
    }
  },
  clear(restaurantId: string) {
    try {
      sessionStorage.removeItem(key(restaurantId))
      localStorage.removeItem(key(restaurantId))
      if (getActiveGuestVenue() === restaurantId) {
        setActiveGuestVenue(null)
      }
    } catch {
      // Nothing to clear.
    }
  },
}

export function setActiveGuestVenue(restaurantId: string | null) {
  activeRestaurantId = restaurantId
  try {
    if (restaurantId) {
      sessionStorage.setItem(ACTIVE_VENUE_KEY, restaurantId)
    } else {
      sessionStorage.removeItem(ACTIVE_VENUE_KEY)
    }
  } catch {
    // Storage blocked.
  }
}

export function getActiveGuestVenue(): string | null {
  if (activeRestaurantId) return activeRestaurantId
  try {
    return sessionStorage.getItem(ACTIVE_VENUE_KEY)
  } catch {
    return null
  }
}

export function currentGuestToken(): string | null {
  const activeVenue = getActiveGuestVenue()
  if (activeVenue) {
    const token = guestTokenStore.get(activeVenue)
    if (token) return token
  }
  try {
    for (let i = 0; i < sessionStorage.length; i++) {
      const storageKey = sessionStorage.key(i)
      if (storageKey && storageKey.startsWith('quebol.guest.') && storageKey !== ACTIVE_VENUE_KEY) {
        const token = sessionStorage.getItem(storageKey)
        if (token) return token
      }
    }
  } catch {
    // Storage inaccessible.
  }
  return null
}

