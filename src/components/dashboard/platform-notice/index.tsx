import { useTranslation } from 'react-i18next'

import { Notice } from '@/components/global/notice'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'

import { Slot } from './styled'

/** Maintenance and announcements set in the platform console, shown to every venue. */
export function PlatformNotice() {
  const { t } = useTranslation('shell')
  const { status } = usePlatformStatus()
  if (!status?.maintenanceMode && !status?.announcement) return null
  return (
    <Slot>
      {status.maintenanceMode && (
        <Notice tone="warning" title={t('maintenance.title')}>
          {status.maintenanceMessage || t('maintenance.body')}
        </Notice>
      )}
      {status.announcement && (
        <Notice tone={status.announcement.tone === 'WARNING' ? 'warning' : 'info'}>
          {status.announcement.text}
        </Notice>
      )}
    </Slot>
  )
}
