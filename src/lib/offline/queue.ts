/**
 * Durable queue of actions taken while the connection was down.
 *
 * IndexedDB rather than localStorage: the queue has to survive a tab crash and a
 * phone locking mid-service, and localStorage is synchronous and capped small.
 *
 * Only *absolute-target* actions are ever queued. Anything phrased relatively —
 * "move this order on one stage" — would move the ticket twice if it replayed
 * twice, so the desired end state is always stored, never the step.
 */

export type QueuedKind = 'order-status' | 'waiter-ack' | 'dish-availability'

export interface QueuedAction {
  id: string
  kind: QueuedKind
  /** Absolute desired end state, so a replay is safe at any later time. */
  payload: Record<string, unknown>
  /** What the queue shows the user while it waits. */
  label: string
  queuedAt: number
  attempts: number
  lastError?: string
}

const DB_NAME = 'quebol-offline'
const DB_VERSION = 1
const STORE = 'actions'

let dbPromise: Promise<IDBDatabase> | null = null

// The pending count is observable, so screens can read it with
// `useSyncExternalStore` instead of mirroring it into component state.
let pendingCount = 0
const countListeners = new Set<() => void>()

function publishCount(next: number) {
  if (next === pendingCount) return
  pendingCount = next
  countListeners.forEach((listener) => listener())
}

export const queueCount = {
  subscribe(onChange: () => void): () => void {
    countListeners.add(onChange)
    return () => countListeners.delete(onChange)
  },
  getSnapshot(): number {
    return pendingCount
  },
}

function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
  return dbPromise
}

async function tx<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>) {
  const db = await openDb()
  return new Promise<T>((resolve, reject) => {
    const transaction = db.transaction(STORE, mode)
    const request = run(transaction.objectStore(STORE))
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

/** IndexedDB is unavailable in some private-browsing modes; degrade, never throw. */
export function offlineStorageAvailable(): boolean {
  try {
    return typeof indexedDB !== 'undefined'
  } catch {
    return false
  }
}

export const offlineQueue = {
  async add(action: Omit<QueuedAction, 'id' | 'queuedAt' | 'attempts'>): Promise<QueuedAction> {
    const entry: QueuedAction = {
      ...action,
      id: crypto.randomUUID(),
      queuedAt: Date.now(),
      attempts: 0,
    }
    await tx('readwrite', (store) => store.put(entry))
    await offlineQueue.refreshCount()
    return entry
  },

  async all(): Promise<QueuedAction[]> {
    const rows = await tx<QueuedAction[]>('readonly', (store) => store.getAll())
    // Replay in the order the staff member acted, or a later tap could be
    // overwritten by an earlier one.
    return [...rows].sort((a, b) => a.queuedAt - b.queuedAt)
  },

  async remove(id: string): Promise<void> {
    await tx('readwrite', (store) => store.delete(id))
    await offlineQueue.refreshCount()
  },

  async update(action: QueuedAction): Promise<void> {
    await tx('readwrite', (store) => store.put(action))
  },

  async clear(): Promise<void> {
    await tx('readwrite', (store) => store.clear())
  },

  async count(): Promise<number> {
    return tx<number>('readonly', (store) => store.count())
  },

  /** Re-read the count and notify subscribers. Safe to call when unavailable. */
  async refreshCount(): Promise<void> {
    try {
      publishCount(await tx<number>('readonly', (store) => store.count()))
    } catch {
      publishCount(0)
    }
  },
}
