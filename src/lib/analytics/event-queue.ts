import { API_BASE } from '@/lib/api/origin'
import { consentStore } from '@/lib/privacy/consent'
import type { LogEventPayload } from '@/types/analytics'

/** Long enough to gather a few dishes, short enough that a visit is counted while it lasts. */
const SEND_AFTER_MS = 20_000
/** The most the server takes in one request. */
const MAX_BATCH = 50
const SEEN_KEY = 'quebol.events-sent'

const waiting = new Map<string, LogEventPayload[]>()
let seen: Set<string> | null = null
let timer: number | null = null

function readSeen(): Set<string> {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(SEEN_KEY) ?? '[]')
    return new Set(Array.isArray(saved) ? saved : [])
  } catch {
    return new Set()
  }
}

/** True the first time only, and remembered across a reload of this tab. */
function isNew(slug: string, event: LogEventPayload): boolean {
  seen ??= readSeen()
  const key = [slug, event.customerSessionId ?? '', event.eventType, event.targetId ?? ''].join('|')
  if (seen.has(key)) return false
  seen.add(key)
  try {
    sessionStorage.setItem(SEEN_KEY, JSON.stringify([...seen]))
  } catch {
    // Blocked storage: still counted once for as long as the page is open.
  }
  return true
}

function flush(): void {
  if (timer !== null) window.clearTimeout(timer)
  timer = null
  const allowed = consentStore.analyticsAllowed()
  for (const [slug, events] of waiting) {
    for (let from = 0; allowed && from < events.length; from += MAX_BATCH) {
      // `keepalive` lets the request finish after the guest has left the page.
      void fetch(`${API_BASE}/public/restaurants/${slug}/events/batch`, {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ events: events.slice(from, from + MAX_BATCH) }),
      }).catch(() => undefined)
    }
  }
  waiting.clear()
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flush()
})
window.addEventListener('pagehide', flush)

/**
 * Counts something a guest did, once per visit.
 *
 * Opening the same dish five times is one view and no extra request. Everything
 * new is held for a moment and sent together, or as the guest leaves the page.
 */
export function queueEvent(slug: string, event: LogEventPayload): void {
  if (!isNew(slug, event)) return
  waiting.set(slug, [...(waiting.get(slug) ?? []), event])
  timer ??= window.setTimeout(flush, SEND_AFTER_MS)
}
