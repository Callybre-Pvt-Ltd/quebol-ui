/**
 * Whether the app can actually reach the server.
 *
 * ``navigator.onLine`` only reports whether a network interface exists, so a
 * phone sitting on a captive-portal wifi in a basement reports "online" while
 * every request fails. It is used as a fast negative signal — false means
 * definitely offline — and a cheap reachability probe settles the rest.
 */

import { API_BASE } from '@/lib/api/origin'

type Listener = (online: boolean) => void

const listeners = new Set<Listener>()
let online = typeof navigator === 'undefined' ? true : navigator.onLine
let probing = false
let lastProbeAt = 0
/** Two probes closer together than this tell you nothing new. */
const PROBE_COOLDOWN_MS = 5_000

function publish(next: boolean) {
  if (next === online) return
  online = next
  listeners.forEach((listener) => listener(online))
}

/**
 * HEAD the health route — open, tiny, and no auth to go stale.
 *
 * Aimed *inside* the API base rather than at the bare origin. A static host in
 * front of the app forwards `/api/...` to the backend and nothing else, so a
 * probe pointed at `/health` never reaches it and the app declares itself
 * offline while every real request is succeeding.
 */
export async function probeConnection(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    publish(false)
    return false
  }
  if (probing) return online
  // A remounting screen, a retry tap and the backstop timer can all ask at once.
  // Answering from the last result keeps a render loop from turning into a
  // request storm — and a storm is what makes the real problem hard to see.
  const now = Date.now()
  if (now - lastProbeAt < PROBE_COOLDOWN_MS) return online
  lastProbeAt = now
  probing = true
  try {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 4_000)
    const response = await fetch(`${API_BASE}/health`, {
      method: 'HEAD',
      cache: 'no-store',
      signal: controller.signal,
    })
    window.clearTimeout(timer)
    publish(response.ok)
    return response.ok
  } catch {
    publish(false)
    return false
  } finally {
    probing = false
  }
}

export const connection = {
  get online() {
    return online
  },
  /** Stable identity, for `useSyncExternalStore`. */
  getSnapshot(): boolean {
    return online
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  /** Subscribe form `useSyncExternalStore` expects: a bare callback. */
  subscribeVoid(onChange: () => void): () => void {
    const listener: Listener = () => onChange()
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  /** Called by the sync engine when a real request succeeds or fails. */
  report(reachable: boolean) {
    publish(reachable)
  },
}

if (typeof window !== 'undefined') {
  // The browser events are the trigger; the probe is what decides. "online" from
  // the OS regularly fires before the connection actually carries traffic.
  window.addEventListener('online', () => void probeConnection())
  window.addEventListener('offline', () => publish(false))
}
