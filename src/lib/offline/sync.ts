/**
 * Replays queued actions once the server is reachable again.
 *
 * Two rules shape this:
 *
 * * **Order matters.** Actions replay oldest-first, one at a time. Two taps on
 *   the same ticket must land in the order the staff member made them.
 * * **A conflict is success, not a failure.** If the server says the ticket has
 *   already reached that status, or has since been cancelled, the queued action
 *   is discarded. Retrying forever would leave the queue permanently stuck on a
 *   ticket that closed hours ago.
 */

import { ApiRequestError } from '@/lib/api/client'
import { connection } from '@/lib/offline/connection'
import { offlineQueue } from '@/lib/offline/queue'
import type { QueuedAction } from '@/lib/offline/queue'

/** Codes that mean "the world moved on" — drop the action rather than retry. */
const SETTLED_CODES = new Set([
  'ORDER_TERMINAL',
  'INVALID_TRANSITION',
  'NOT_FOUND',
  'ORDER_NOT_FOUND',
])

const MAX_ATTEMPTS = 5

type Sender = (action: QueuedAction) => Promise<void>
const senders = new Map<string, Sender>()

/** Registered by the feature that owns each kind, to avoid a circular import. */
export function registerSender(kind: string, send: Sender): void {
  senders.set(kind, send)
}

export interface SyncResult {
  sent: number
  dropped: number
  remaining: number
}

let running = false

export async function syncQueue(): Promise<SyncResult> {
  if (running) return { sent: 0, dropped: 0, remaining: await offlineQueue.count() }
  running = true
  let sent = 0
  let dropped = 0

  try {
    for (const action of await offlineQueue.all()) {
      const send = senders.get(action.kind)
      if (!send) {
        // Nothing knows how to replay this any more — a stale entry from an
        // older build. Dropping it is better than blocking everything behind it.
        await offlineQueue.remove(action.id)
        dropped += 1
        continue
      }

      try {
        await send(action)
        await offlineQueue.remove(action.id)
        sent += 1
        connection.report(true)
      } catch (error) {
        const code = error instanceof ApiRequestError ? error.code : ''
        const status = error instanceof ApiRequestError ? error.status : 0

        if (SETTLED_CODES.has(code) || status === 404 || status === 409 || status === 422) {
          await offlineQueue.remove(action.id)
          dropped += 1
          continue
        }

        if (status === 0) {
          // Still unreachable. Stop here and keep the queue intact — pressing on
          // would only burn attempts on every entry.
          connection.report(false)
          break
        }

        const attempts = action.attempts + 1
        if (attempts >= MAX_ATTEMPTS) {
          await offlineQueue.remove(action.id)
          dropped += 1
          continue
        }
        await offlineQueue.update({
          ...action,
          attempts,
          lastError: error instanceof Error ? error.message : String(error),
        })
        break
      }
    }
  } finally {
    running = false
  }

  return { sent, dropped, remaining: await offlineQueue.count() }
}
