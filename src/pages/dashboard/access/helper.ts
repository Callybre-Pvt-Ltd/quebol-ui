import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { useAuth } from '@/lib/auth/use-auth'
import { queryKeys } from '@/lib/query/keys'

/**
 * A teammate is signed in but their owner has not created the venue yet.
 *
 * Refreshing means re-reading `me`: `hasRestaurant` flips the moment the owner
 * finishes setup, and StaffGate then moves this person straight to the floor.
 */
export function useAccessWait() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const [checking, setChecking] = useState(false)

  return {
    email: user?.email ?? '',
    checking,
    recheck: () => {
      setChecking(true)
      void queryClient
        .invalidateQueries({ queryKey: queryKeys.me })
        .finally(() => setChecking(false))
    },
  }
}
