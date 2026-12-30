import { useTranslation } from 'react-i18next'

import { ConfirmAction } from '@/components/admin/confirm-action'
import { Stack } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import { Switch } from '@/components/global/switch'
import { adminApi } from '@/lib/api/admin'
import type { AdminSettings } from '@/types/admin'

import { FEATURES, useFeatureSettings } from './helper'

export function FeatureSettings({ settings }: { settings: AdminSettings }) {
  const { t } = useTranslation('admin')
  const { asking, close, change, saving } = useFeatureSettings()
  return (
    <Card title={t('settings.features.title')} hint={t('settings.features.hint')}>
      <Stack>
        {FEATURES.map((key) => (
          <Switch
            key={key}
            label={t(`settings.features.${key}`)}
            hint={t(`settings.features.affects.${key}`)}
            checked={settings.features[key]}
            disabled={saving}
            onChange={(on) => change(key, on)}
          />
        ))}
      </Stack>
      {asking && (
        <ConfirmAction
          title={t('settings.features.offTitle', { name: t(`settings.features.${asking}`) })}
          message={t(`settings.features.affects.${asking}`)}
          confirmLabel={t('settings.features.offConfirm')}
          confirmVariant="danger"
          done={t('settings.features.off', { name: t(`settings.features.${asking}`) })}
          run={() => adminApi.updateSettings({ features: { [asking]: false } })}
          onClose={close}
        />
      )}
    </Card>
  )
}
