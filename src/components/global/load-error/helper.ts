import type { TFunction } from 'i18next'
import { TriangleAlert, WifiOff } from 'lucide-react'

/**
 * What to tell somebody whose data did not arrive.
 *
 * Offline is worth saying out loud — it is the one failure the person can
 * actually do something about, and on a phone in a basement kitchen it is by far
 * the most likely one.
 */
export function loadErrorCopy(t: TFunction, offline: boolean) {
  return {
    icon: offline ? WifiOff : TriangleAlert,
    title: offline ? t('states.offlineTitle') : t('states.loadFailedTitle'),
    hint: offline ? t('states.offlineHint') : t('states.loadFailedHint'),
  }
}
