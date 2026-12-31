import { useEffect, useState, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'

import { consentStore } from '@/lib/privacy/consent'
import { installStore } from '@/lib/pwa/install-store'
import { isIos, isStandalone } from '@/utils/pwa/platform'

/** What already sits at the bottom of the screen underneath the banner. */
export type InstallPlace = 'page' | 'dashboard' | 'guest'

const DISMISS_KEY = 'quebol.installHint'

export function useInstallHint() {
  const location = useLocation()
  const deferred = useSyncExternalStore(
    installStore.subscribe,
    installStore.getDeferred,
    () => null,
  )
  const consent = useSyncExternalStore(
    consentStore.subscribe,
    consentStore.getSnapshot,
    consentStore.getSnapshot,
  )
  const iosHint = isIos()
  const [hidden, setHidden] = useState(() => localStorage.getItem(DISMISS_KEY) === '1')
  const [standalone, setStandalone] = useState(() => isStandalone())

  useEffect(() => {
    const onChange = () => setStandalone(isStandalone())
    const media = window.matchMedia('(display-mode: standalone)')
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1')
    setHidden(true)
  }

  const install = async () => {
    const outcome = await installStore.prompt()
    if (outcome === 'accepted') dismiss()
  }

  // One question at a time: both cards sit in the same corner of a phone.
  const visible =
    consent !== null && !hidden && !standalone && (Boolean(deferred) || iosHint)
  const place: InstallPlace = location.pathname.startsWith('/dashboard')
    ? 'dashboard'
    : location.pathname.startsWith('/r/')
      ? 'guest'
      : 'page'

  return {
    visible,
    iosHint: iosHint && !deferred,
    place,
    canInstall: Boolean(deferred),
    dismiss,
    install,
  }
}
