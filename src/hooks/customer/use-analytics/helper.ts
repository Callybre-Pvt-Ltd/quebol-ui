import { useCallback, useEffect } from 'react'

import { queueEvent } from '@/lib/analytics/event-queue'
import { getVisitorKey } from '@/lib/analytics/visitor'
import { sessionStore } from '@/lib/customer/session-store'
import { consentStore } from '@/lib/privacy/consent'
import type { AnalyticsEventType } from '@/types/analytics'

/** Counts the scan and menu view, and hands back a way to count what is opened. */
export function useTrackMenuVisit(slug: string, restaurantId: string) {
  const track = useCallback(
    (eventType: AnalyticsEventType, targetId: string | null = null) => {
      // No consent, no event. Counting how a menu is browsed is the one thing
      // here somebody can reasonably decline, so declining has to stop it.
      if (!slug || !consentStore.analyticsAllowed()) return
      const session = sessionStore.get(restaurantId)
      queueEvent(slug, {
        eventType,
        customerSessionId: session?.id ?? null,
        tableNumber: session?.tableNumber ?? null,
        visitorKey: getVisitorKey(),
        targetId,
      })
    },
    [slug, restaurantId],
  )

  useEffect(() => {
    track('QR_SCAN')
    track('MENU_VIEW')
  }, [track])

  return { track }
}
