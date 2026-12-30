import { useTranslation } from 'react-i18next'

import { Stack } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { Skeleton } from '@/components/global/skeleton'
import { Switch } from '@/components/global/switch'

import { ALERT_EVENTS, useAlertSettings } from './helper'

export function AlertSettings() {
  const { t } = useTranslation('admin')
  const alerts = useAlertSettings()
  const { settings } = alerts
  if (alerts.query.isLoading) return <Skeleton height="320px" />
  if (!settings) return <LoadError onRetry={() => void alerts.query.refetch()} />
  return (
    <Card title={t('settings.alerts.title')} hint={t('settings.alerts.hint')}>
      <Stack>
        {!settings.smtpConfigured && (
          <Notice tone="warning">{t('settings.alerts.smtpMissing')}</Notice>
        )}
        <Switch
          label={t('settings.alerts.master')}
          hint={
            settings.adminEmail
              ? t('settings.alerts.sendingTo', { email: settings.adminEmail })
              : t('settings.alerts.noAddress')
          }
          checked={settings.enabled}
          disabled={alerts.saving}
          onChange={alerts.setEnabled}
        />
        {ALERT_EVENTS.map((event) => (
          <Switch
            key={event}
            label={t(`settings.alerts.events.${event}`)}
            hint={t(`settings.alerts.eventHints.${event}`)}
            checked={alerts.isOn(event)}
            disabled={alerts.saving || !settings.enabled}
            onChange={(on) => alerts.toggle(event, on)}
          />
        ))}
      </Stack>
    </Card>
  )
}
