import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useSaveSettings } from '@/hooks/admin/use-save-settings/helper'
import type { PlatformFeatures } from '@/types/platform'

export type FeatureKey = keyof PlatformFeatures

export const FEATURES: ReadonlyArray<FeatureKey> = [
  'aiMenuScan',
  'onlinePayments',
  'offers',
  'guestReviews',
  'waiterCalls',
  'parcelOrders',
]

export function useFeatureSettings() {
  const { t } = useTranslation('admin')
  const { save, saving } = useSaveSettings()
  const [asking, setAsking] = useState<FeatureKey | null>(null)
  return {
    saving,
    asking,
    close: () => setAsking(null),
    // Switching on harms nobody. Switching off reaches every restaurant, so it asks.
    change: (key: FeatureKey, on: boolean) => {
      if (!on) return setAsking(key)
      save(
        { features: { [key]: true } },
        t('settings.features.on', { name: t(`settings.features.${key}`) }),
      )
    },
  }
}
