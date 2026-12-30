import { useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { queryKeys } from '@/lib/query/keys'

/**
 * Marks everything the console shows as out of date.
 *
 * One change moves several screens at once, the audit log and the overview among
 * them, and only what is on screen is fetched again.
 */
export function useAdminRefresh() {
  const queryClient = useQueryClient()
  return useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: ['admin'] })
    void queryClient.invalidateQueries({ queryKey: queryKeys.platformStatus })
  }, [queryClient])
}
