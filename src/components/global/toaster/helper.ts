import { useSyncExternalStore } from 'react'

import { toast } from '@/lib/notify/toast'

export function useToasts() {
  return useSyncExternalStore(toast.subscribe, toast.getSnapshot, toast.getSnapshot)
}
