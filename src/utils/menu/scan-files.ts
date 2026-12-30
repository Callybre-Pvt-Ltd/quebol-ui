import { localKey } from '@/utils/menu/local-key'

/** The server's own limits, checked here first so a refusal costs no upload. */
export const MAX_SCAN_FILES = 8
const MAX_FILE_BYTES = 20 * 1024 * 1024
const MAX_TOTAL_BYTES = 80 * 1024 * 1024

export const SCAN_ACCEPT = '.jpg,.jpeg,.png,.webp,.heic,.heif,.pdf,.csv,.xlsx,image/*,application/pdf'

const IMAGE = /\.(jpe?g|png|webp|heic|heif)$/i
const SHEET = /\.(csv|xlsx)$/i

export type ScanFileKind = 'image' | 'pdf' | 'sheet'
export type ScanFileProblem = 'type' | 'empty' | 'size' | 'twice' | 'count' | 'total'

export interface ScanUpload {
  key: string
  file: File
  kind: ScanFileKind | null
  /** Blob URL, for photos only. Whoever drops the row must revoke it. */
  thumbnail: string | null
  problem: ScanFileProblem | null
}

export function isSheetName(name: string | null): boolean {
  return SHEET.test(name ?? '')
}

function kindOf(file: File): ScanFileKind | null {
  if (SHEET.test(file.name)) return 'sheet'
  if (/\.pdf$/i.test(file.name) || file.type === 'application/pdf') return 'pdf'
  if (IMAGE.test(file.name) || /^image\/(jpeg|png|webp|heic|heif)$/.test(file.type)) return 'image'
  return null
}

export function toUpload(file: File): ScanUpload {
  const kind = kindOf(file)
  return {
    key: localKey('file'),
    file,
    kind,
    thumbnail: kind === 'image' ? URL.createObjectURL(file) : null,
    problem: null,
  }
}

/** Judges the whole list again, since removing one file can clear another. */
export function checkUploads(uploads: ScanUpload[]): ScanUpload[] {
  const seen = new Set<string>()
  let count = 0
  let total = 0
  return uploads.map((upload) => {
    const { file, kind } = upload
    const identity = `${file.name}|${file.size}|${file.lastModified}`
    const problem = ((): ScanFileProblem | null => {
      if (!kind) return 'type'
      if (file.size === 0) return 'empty'
      if (file.size > MAX_FILE_BYTES) return 'size'
      if (seen.has(identity)) return 'twice'
      if (count >= MAX_SCAN_FILES) return 'count'
      if (total + file.size > MAX_TOTAL_BYTES) return 'total'
      return null
    })()
    if (!problem) {
      seen.add(identity)
      count += 1
      total += file.size
    }
    return { ...upload, problem }
  })
}

export function fileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
