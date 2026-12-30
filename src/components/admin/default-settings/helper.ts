import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { useSaveSettings } from '@/hooks/admin/use-save-settings/helper'
import type { AdminSettings } from '@/types/admin'

const RADIUS_MIN = 20
const RADIUS_MAX = 5000

export function useDefaultSettings({ venueDefaults }: AdminSettings) {
  const { t } = useTranslation('admin')
  const { save, saving } = useSaveSettings()
  const [waiter, setWaiter] = useState(venueDefaults.waiterCallEnabled)
  const [radius, setRadius] = useState(String(venueDefaults.geofenceRadiusMeters))
  const metres = Number(radius)
  const valid = Number.isInteger(metres) && metres >= RADIUS_MIN && metres <= RADIUS_MAX
  return {
    waiter,
    setWaiter,
    radius,
    setRadius,
    radiusError: valid ? undefined : t('settings.defaults.radiusError'),
    changed:
      waiter !== venueDefaults.waiterCallEnabled || metres !== venueDefaults.geofenceRadiusMeters,
    saving,
    submit: (event: FormEvent) => {
      event.preventDefault()
      if (!valid) return
      save({ venueDefaults: { waiterCallEnabled: waiter, geofenceRadiusMeters: metres } })
    },
  }
}
