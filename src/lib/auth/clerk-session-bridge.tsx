import { useEffect, useRef, useState } from 'react'
import { useAuth as useClerkAuth } from '@clerk/react'
import { useQueryClient } from '@tanstack/react-query'

import { authApi } from '@/lib/api/auth'
import { clerkSyncState } from '@/lib/auth/clerk-sync-state'
import { isClerkSyncBlocked } from '@/lib/auth/session-guard'
import { adoptSession } from '@/lib/auth/session-sync'
import { useAuth } from '@/lib/auth/use-auth'

/** After Google SSO, exchange the Clerk session for Quebol JWT + DB user. */
export function ClerkSessionBridge() {
  const { isLoaded, isSignedIn, getToken } = useClerkAuth()
  const { isAuthenticated } = useAuth()
  const queryClient = useQueryClient()
  const inFlight = useRef(false)
  const [retryTick, setRetryTick] = useState(0)
  const retries = useRef(0)

  // Clerk's own session is short-lived; ours is not. When Clerk's lapses we keep
  // the Quebol session the sign-in minted, because a kitchen should stay signed in
  // on its own tablet until somebody signs out on purpose. A revoked refresh token
  // and an explicit sign-out are what end a session now — never Clerk ageing out.

  // A Clerk session with no Quebol session yet means a sign-in is mid-flight.
  // Route guards watch this so they hold rather than redirect to login.
  useEffect(() => {
    const waiting = Boolean(isLoaded && isSignedIn && !isAuthenticated && !isClerkSyncBlocked())
    clerkSyncState.set(waiting)
    return () => clerkSyncState.set(false)
  }, [isLoaded, isSignedIn, isAuthenticated])

  useEffect(() => {
    if (!isSignedIn || isAuthenticated) {
      retries.current = 0
      return
    }
    if (isClerkSyncBlocked() || inFlight.current) return
    inFlight.current = true
    void (async () => {
      try {
        const token = await getToken()
        if (!token) {
          inFlight.current = false
          clerkSyncState.set(false)
          return
        }
        const result = await authApi.syncClerk(token)
        adoptSession(queryClient, result.user, result.tokens)
        retries.current = 0
      } catch {
        inFlight.current = false
        if (retries.current >= 5) {
          clerkSyncState.set(false)
          return
        }
        retries.current += 1
        window.setTimeout(() => setRetryTick((tick) => tick + 1), 800 * retries.current)
      }
    })()
  }, [isSignedIn, isAuthenticated, getToken, retryTick, queryClient])

  return null
}
