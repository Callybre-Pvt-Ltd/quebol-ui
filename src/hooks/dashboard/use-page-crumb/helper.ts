import { useEffect } from 'react'

import { crumbStore } from '@/lib/dashboard/crumb-store'

/** Names what the page is showing in the top bar, and clears it on the way out. */
export function usePageCrumb(label: string) {
  useEffect(() => {
    crumbStore.set(label)
    return () => crumbStore.set(null)
  }, [label])
}
