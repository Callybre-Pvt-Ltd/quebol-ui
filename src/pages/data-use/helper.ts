import { useSyncExternalStore } from 'react'

import { consentStore } from '@/lib/privacy/consent'

/** Every strictly-necessary item, in the order a reader meets them. */
export const ESSENTIAL_KEYS = [
  'cookies.essentialCart',
  'cookies.essentialSession',
  'cookies.essentialScan',
  'cookies.essentialAuth',
  'cookies.essentialVenue',
  'cookies.essentialUi',
] as const

export function useConsentChoice() {
  const choice = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.getSnapshot,
    consentStore.getSnapshot,
  )
  return {
    choice,
    stateKey:
      choice === 'all'
        ? 'cookies.stateAll'
        : choice === 'essential'
          ? 'cookies.stateEssential'
          : 'cookies.stateUnset',
    allowAll: () => consentStore.set('all'),
    onlyEssential: () => consentStore.set('essential'),
  }
}
