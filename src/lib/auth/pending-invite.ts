/**
 * The invitation somebody is in the middle of accepting.
 *
 * Accepting an invite as a new user is not one hop, it is four: open the link,
 * sign up, verify an email, come back. Session storage cannot carry a token
 * across that — a verification link opens a *new tab*, and session storage is
 * per-tab. Losing it there sends the person back to their mailbox to click the
 * same link again, which is exactly the moment people give up.
 *
 * So this lives in local storage, with a deliberate expiry: a token parked days
 * ago must not hijack an ordinary sign-in later.
 */

const KEY = 'aahaar.pendingInvite'
/** Long enough for a signup with email verification, short enough to be forgotten. */
const TTL_MS = 2 * 60 * 60 * 1000

interface Parked {
  token: string
  parkedAt: number
}

function read(): Parked | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Parked>
    if (typeof parsed.token !== 'string' || typeof parsed.parkedAt !== 'number') return null
    if (Date.now() - parsed.parkedAt > TTL_MS) {
      localStorage.removeItem(KEY)
      return null
    }
    return { token: parsed.token, parkedAt: parsed.parkedAt }
  } catch {
    // Private mode, quota, or a hand-edited value: an unusable park is no park.
    return null
  }
}

export const pendingInvite = {
  /** Remember the invite being accepted. Re-parking refreshes the clock. */
  park(token: string): void {
    if (!token) return
    try {
      localStorage.setItem(KEY, JSON.stringify({ token, parkedAt: Date.now() }))
    } catch {
      // Nothing to do — the flow still works inside a single tab.
    }
  },
  /** Peek without consuming: a reload mid-signup must not lose the invite. */
  token(): string | null {
    return read()?.token ?? null
  },
  /** Called once the invitation has actually been accepted, or given up on. */
  clear(): void {
    try {
      localStorage.removeItem(KEY)
    } catch {
      // Already gone as far as the caller is concerned.
    }
  },
}
