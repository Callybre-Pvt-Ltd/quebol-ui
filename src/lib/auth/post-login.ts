import { pendingInvite } from '@/lib/auth/pending-invite'
import { staffHomePath } from '@/lib/auth/staff-home'
import type { User } from '@/types/auth'

const KEY = 'aahaar.next'

/**
 * Where to send somebody once they have signed in.
 *
 * An invitation link parks its own path here before handing over to the login
 * screen, so accepting stays one tap instead of a second trip to the mailbox.
 * Session storage rather than a query string on every redirect: the value has to
 * survive Clerk bouncing through its own hosted pages and back.
 */
export const pendingDestination = {
  /** Only same-origin paths — an absolute URL here would be an open redirect. */
  set(path: string | null): void {
    if (!path || !path.startsWith('/') || path.startsWith('//')) return
    sessionStorage.setItem(KEY, path)
  },
  take(): string | null {
    const value = sessionStorage.getItem(KEY)
    if (value) sessionStorage.removeItem(KEY)
    return value
  },
}

/**
 * Where to land after signing in.
 *
 * A half-accepted invitation outranks everything: the person clicked a link,
 * was asked to authenticate, and is owed the accept screen rather than a
 * dashboard that does not yet contain the venue they were invited to. It is
 * only peeked at here — the invite screen clears it once accepted, so a reload
 * or a second sign-in attempt mid-flow still comes back to the right place.
 */
export function postLoginPath(user: User): string {
  const invited = pendingInvite.token()
  if (invited) return `/invite/${invited}`
  return pendingDestination.take() ?? staffHomePath(user)
}
