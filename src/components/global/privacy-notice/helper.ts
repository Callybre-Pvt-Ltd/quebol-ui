import { useSyncExternalStore } from 'react'

import { consentStore } from '@/lib/privacy/consent'

/**
 * Whether to ask, and what to do with the answer.
 *
 * Asked once. A choice either way puts the notice away for good — the cookie
 * page is where somebody changes their mind, not a strip that keeps reappearing
 * over the menu they are trying to read.
 */
export function usePrivacyNotice() {
  const choice = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.getSnapshot,
    () => 'essential' as const,
  )
  return {
    open: choice === null,
    acceptAll: () => consentStore.set('all'),
    essentialOnly: () => consentStore.set('essential'),
  }
}
