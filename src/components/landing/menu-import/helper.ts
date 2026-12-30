import { Copy, FileLock2, ListChecks } from 'lucide-react'

export const IMPORT_POINTS = [
  { key: 'check', icon: ListChecks },
  { key: 'duplicate', icon: Copy },
  { key: 'private', icon: FileLock2 },
] as const
