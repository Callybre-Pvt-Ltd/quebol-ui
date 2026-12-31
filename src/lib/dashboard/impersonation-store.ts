const KEY = 'quebol.impersonation'

/**
 * Points the dashboard at the venue an open support session is for.
 *
 * This grants nothing. The session lives on the server, which checks it on every
 * request; this only remembers which venue to draw.
 */
export interface Impersonation {
  restaurantId: string
  restaurantName: string
  /** When the server stops honouring it. */
  expiresAt: string
}

type Listener = () => void
const listeners = new Set<Listener>()

let snapshot: Impersonation | null = read()

function read(): Impersonation | null {
  const raw = localStorage.getItem(KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Impersonation
    if (!parsed?.restaurantId || !parsed?.restaurantName || !parsed?.expiresAt) return null
    if (new Date(parsed.expiresAt).getTime() <= Date.now()) return null
    return parsed
  } catch {
    return null
  }
}

function refresh() {
  snapshot = read()
  listeners.forEach((fn) => fn())
}

export const impersonationStore = {
  get(): Impersonation | null {
    return snapshot
  },
  getSnapshot(): Impersonation | null {
    return snapshot
  },
  set(value: Impersonation) {
    localStorage.setItem(KEY, JSON.stringify(value))
    refresh()
  },
  clear() {
    localStorage.removeItem(KEY)
    refresh()
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
