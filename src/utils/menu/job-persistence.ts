/** Persist in-flight menu AI/Excel jobs so banners survive closing the site. */

const scanKey = (restaurantId: string) => `quebol.menuScanJob.${restaurantId}`
const photoHintKey = (restaurantId: string) => `quebol.photoHintSeen.${restaurantId}`
const importKey = (restaurantId: string) => `quebol.menuImportJob.${restaurantId}`

function read(key: string): string | null {
  try {
    const local = localStorage.getItem(key)
    if (local) return local
    // Migrate older session-only jobs so a mid-scan banner survives site close.
    const session = sessionStorage.getItem(key)
    if (session) {
      localStorage.setItem(key, session)
      sessionStorage.removeItem(key)
      return session
    }
    return null
  } catch {
    return null
  }
}

function write(key: string, value: string | null) {
  try {
    if (!value) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    // Private mode / blocked storage — in-page state still works.
  }
}

export function readScanJobId(restaurantId: string) {
  return read(scanKey(restaurantId))
}

export function writeScanJobId(restaurantId: string, jobId: string | null) {
  write(scanKey(restaurantId), jobId)
}

export function readImportJobId(restaurantId: string) {
  return read(importKey(restaurantId))
}

export function writeImportJobId(restaurantId: string, jobId: string | null) {
  write(importKey(restaurantId), jobId)
}

const draftKey = (restaurantId: string) => `quebol.menuScanDraft.${restaurantId}`

/** Edits made while reviewing an import, tied to the job they belong to. */
export function readScanDraft<T>(restaurantId: string, jobId: string): T | null {
  try {
    const saved = JSON.parse(localStorage.getItem(draftKey(restaurantId)) ?? 'null') as {
      jobId: string
      draft: T
    } | null
    return saved?.jobId === jobId ? saved.draft : null
  } catch {
    return null
  }
}

export function writeScanDraft(restaurantId: string, jobId: string, draft: unknown) {
  write(draftKey(restaurantId), JSON.stringify({ jobId, draft }))
}

export function clearScanDraft(restaurantId: string) {
  write(draftKey(restaurantId), null)
}

/** How many bare dishes there were when the owner last said "not now" to photos. */
export function readPhotoHint(restaurantId: string) {
  return Number(read(photoHintKey(restaurantId)) ?? 0)
}

export function writePhotoHint(restaurantId: string, bareDishes: number) {
  write(photoHintKey(restaurantId), String(bareDishes))
}
