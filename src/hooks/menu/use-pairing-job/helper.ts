import { useCallback, useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'

import { menuApi } from '@/lib/api/menu'
import { queryKeys } from '@/lib/query/keys'

/**
 * Watches a background pairing run.
 *
 * Suggestions are generated off the request path, so the dish or the import is
 * already saved by the time this starts. All the dashboard has to do is show a
 * quiet banner and refresh the menu once the run reports done.
 */
export function usePairingJob(restaurantId: string) {
  const queryClient = useQueryClient()
  const [jobId, setJobId] = useState<string | null>(null)

  const job = useQuery({
    queryKey: queryKeys.pairingJob(restaurantId, jobId ?? ''),
    queryFn: () => menuApi.getAutopairJob(restaurantId, jobId!),
    enabled: Boolean(restaurantId && jobId),
    // Short poll only while a run is live; stops the moment it settles.
    refetchInterval: (query) => {
      const status = query.state.data?.status
      return status === 'pending' || status === 'running' ? 1_500 : false
    },
  })

  const status = job.data?.status ?? null
  const running = status === 'pending' || status === 'running'

  const start = useCallback(async () => {
    if (!restaurantId) return
    const started = await menuApi.startAutopair(restaurantId)
    setJobId(started.jobId)
  }, [restaurantId])

  // Fresh pairings changed the menu, so pull it once when the run settles.
  // In an effect, not in render — invalidating during render would loop.
  useEffect(() => {
    if (status !== 'done') return
    void queryClient.invalidateQueries({ queryKey: queryKeys.dashboardMenu(restaurantId) })
    void queryClient.invalidateQueries({ queryKey: queryKeys.allUpsells })
  }, [status, restaurantId, queryClient])

  return {
    start,
    running,
    paired: job.data?.paired ?? 0,
    finished: status === 'done',
    aiFailed: job.data?.aiFailed ?? false,
    failed: status === 'error',
    dismiss: () => setJobId(null),
  }
}
