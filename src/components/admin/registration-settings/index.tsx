import { useTranslation } from 'react-i18next'

import { Card } from '@/components/global/card'
import { Switch } from '@/components/global/switch'
import { useSaveSettings } from '@/hooks/admin/use-save-settings/helper'
import type { AdminSettings } from '@/types/admin'

export function RegistrationSettings({ settings }: { settings: AdminSettings }) {
  const { t } = useTranslation('admin')
  const { save, saving } = useSaveSettings()
  return (
    <Card title={t('settings.registration.title')}>
      <Switch
        label={t('settings.registration.label')}
        hint={t('settings.registration.hint')}
        checked={settings.openRegistration}
        disabled={saving}
        onChange={(openRegistration) => save({ openRegistration })}
      />
    </Card>
  )
}
