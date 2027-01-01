import type { QueryClient, QueryKey } from '@tanstack/react-query'

const STORAGE_KEY = 'quebol.queryCache.v1'
const MAX_AGE_MS = 30 * 60_000
const MAX_BYTES = 2 * 1024 * 1024
const DEBOUNCE_MS = 800

interface CachedEntry {
  queryKey: QueryKey
  queryHash: string
  data: unknown
  dataUpdatedAt: number
}

interface PersistedPayload {
  savedAt: number
  entries: CachedEntry[]
}

/**
 * Queries we never persist across reloads: transient searches, auth secrets, payment
 * polls, and the photo library, which ships with the app and changes with it.
 */
const NOT_PERSISTED = new Set(['payOnline', 'menuScan', 'sheetImport', 'pairing', 'photo-library'])

function shouldPersist(queryKey: QueryKey): boolean {
  const head = queryKey[0]
  if (typeof head !== 'string') return false
  return !NOT_PERSISTED.has(head)
}

export function clearPersistedQueryCache(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage unavailable (private mode, blocked cookies).
  }
}

export function hydrateQueryCache(client: QueryClient): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw) as PersistedPayload
    if (!parsed || !Array.isArray(parsed.entries)) return
    const now = Date.now()
    if (now - parsed.savedAt > MAX_AGE_MS) {
      localStorage.removeItem(STORAGE_KEY)
      return
    }
    for (const entry of parsed.entries) {
      if (!entry || !Array.isArray(entry.queryKey) || entry.data === undefined) continue
      if (now - entry.dataUpdatedAt > MAX_AGE_MS) continue
      if (!shouldPersist(entry.queryKey)) continue
      client.setQueryData(entry.queryKey, entry.data, { updatedAt: entry.dataUpdatedAt })
    }
  } catch {
    clearPersistedQueryCache()
  }
}

export function startQueryCachePersistence(client: QueryClient): () => void {
  hydrateQueryCache(client)
  let timer: number | null = null

  const flush = () => {
    timer = null
    try {
      const now = Date.now()
      const entries: CachedEntry[] = []
      for (const query of client.getQueryCache().getAll()) {
        if (query.state.status !== 'success' || query.state.data === undefined) continue
        if (now - query.state.dataUpdatedAt > MAX_AGE_MS) continue
        if (!shouldPersist(query.queryKey)) continue
        entries.push({
          queryKey: query.queryKey,
          queryHash: query.queryHash,
          data: query.state.data,
          dataUpdatedAt: query.state.dataUpdatedAt,
        })
      }
      const serialized = JSON.stringify({ savedAt: now, entries } satisfies PersistedPayload)
      if (serialized.length <= MAX_BYTES) {
        localStorage.setItem(STORAGE_KEY, serialized)
      }
    } catch {
      // Ignore quota or serialization errors; in-memory cache still works.
    }
  }

  const unsubscribe = client.getQueryCache().subscribe((event) => {
    if (event.type !== 'updated' && event.type !== 'removed') return
    if (timer !== null) window.clearTimeout(timer)
    timer = window.setTimeout(flush, DEBOUNCE_MS)
  })

  return () => {
    unsubscribe()
    if (timer !== null) window.clearTimeout(timer)
  }
}
