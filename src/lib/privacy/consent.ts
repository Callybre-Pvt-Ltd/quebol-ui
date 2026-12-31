/**
 * What the visitor agreed to, and the one thing it actually changes.
 *
 * Quebol stores almost nothing optional. Sign-in tokens, your cart, your table
 * check-in and the venue you are looking at are all strictly necessary — the
 * product cannot work without them, and no consent banner can honestly offer to
 * turn them off.
 *
 * Exactly one thing is optional: the anonymous visitor key behind "how many
 * people scanned this table today". Choosing "essential only" genuinely stops
 * it being created and genuinely stops the events being sent, so the choice is
 * real rather than decorative.
 */
export type ConsentChoice = 'all' | 'essential'

const KEY = 'quebol.consent'
const VISITOR_KEY = 'quebol:visitor-key'

type Listener = () => void
const listeners = new Set<Listener>()

function read(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw === 'all' || raw === 'essential' ? raw : null
  } catch {
    // Storage blocked. Treat it as "not asked yet" rather than as consent.
    return null
  }
}

let snapshot: ConsentChoice | null = read()

export const consentStore = {
  /** Analytics may only be sent on an explicit yes. */
  analyticsAllowed(): boolean {
    return snapshot === 'all'
  },
  set(choice: ConsentChoice) {
    snapshot = choice
    try {
      window.localStorage.setItem(KEY, choice)
      if (choice === 'essential') {
        // Saying no has to remove what a previous yes created, or the choice is
        // only a promise about the future.
        window.localStorage.removeItem(VISITOR_KEY)
      }
    } catch {
      // Nothing to persist to; the choice still holds for this page view.
    }
    listeners.forEach((listener) => listener())
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  /** null while the question is still open. */
  getSnapshot(): ConsentChoice | null {
    return snapshot
  },
}
