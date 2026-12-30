import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { connection, probeConnection } from '@/lib/offline/connection'
import { offlineQueue, queueCount } from '@/lib/offline/queue'
import { syncQueue } from '@/lib/offline/sync'
import '@/lib/offline/actions'

const RECHECK_MS = 15_000

/**
 * Watches the connection and drains the queue when it comes back.
 *
 * Mounted once, high in the dashboard, so a staff member who fixes the wifi does
 * not have to find the right screen for their taps to go through.
 */
export function useOfflineSync() {
  const queryClient = useQueryClient()
  // An external store, so it is read rather than mirrored into state — copying it
  // in an effect is what `react-hooks/set-state-in-effect` is warning about.
  const online = useSyncExternalStore(
    connection.subscribeVoid,
    connection.getSnapshot,
    connection.getSnapshot,
  )
  const pending = useSyncExternalStore(
    queueCount.subscribe,
    queueCount.getSnapshot,
    queueCount.getSnapshot,
  )
  const [justSynced, setJustSynced] = useState(0)

  const drain = useCallback(async () => {
    const result = await syncQueue()
    await offlineQueue.refreshCount()
    if (result.sent > 0) {
      setJustSynced(result.sent)
      // Everything the queue touched is stale now, so pull the screens fresh.
      void queryClient.invalidateQueries()
      window.setTimeout(() => setJustSynced(0), 4_000)
    }
  }, [queryClient])

  useEffect(() => {
    void offlineQueue.refreshCount()
    // Drain on every transition back to reachable.
    const unsubscribe = connection.subscribe((next) => {
      if (next) void drain()
    })
    // Probe on mount only when the connection is still in doubt. Every
    // successful API response already reports reachability, so once anything has
    // come back there is nothing left to prove — and a screen that remounts
    // would otherwise fire a health check on each remount for no reason.
    const settled = connection.online ? Promise.resolve(true) : probeConnection()
    void settled.then((reachable) => {
      if (reachable) void drain()
    })
    // Only while we believe we are offline. Captive portals never fire an
    // "online" event, so something has to keep asking — but once the connection
    // is good, ordinary API traffic reports it and a standing poll is just noise
    // in the network tab and a request every fifteen seconds forever.
    const timer = window.setInterval(() => {
      if (!connection.online) void probeConnection()
    }, RECHECK_MS)
    return () => {
      unsubscribe()
      window.clearInterval(timer)
    }
  }, [drain])

  return {
    online,
    pending,
    justSynced,
    retryNow: () => void probeConnection().then(() => drain()),
  }
}
