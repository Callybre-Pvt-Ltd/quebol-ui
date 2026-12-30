import { QueryClient } from '@tanstack/react-query'

import { ApiRequestError } from '@/lib/api/client'
import { freshFor, keepFor } from '@/lib/query/cache'

const NON_RETRYABLE_STATUSES = new Set([401, 403, 404, 429])

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Freshness is the only lever that decides whether navigating costs a
      // request. Everything that can change either arrives over the live socket
      // or is invalidated by the mutation that changed it, so the default is to
      // trust the cache for a while.
      staleTime: freshFor.ownAction,
      // Long enough that going back to a screen is free rather than a refetch.
      gcTime: keepFor.standard,
      // Never retry auth errors, missing resources, or 429 rate limits — retrying
      // a 429 only doubles traffic against an already-full bucket.
      retry: (failureCount, error) => {
        if (error instanceof ApiRequestError && NON_RETRYABLE_STATUSES.has(error.status)) {
          return false
        }
        return failureCount < 1
      },
      // Both of these only fire for data already past its staleTime, so they
      // cost nothing while the cache is fresh and guarantee the guest or the
      // kitchen never reads a stale screen after being away.
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 0,
    },
  },
})
