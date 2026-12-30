import { useTranslation } from 'react-i18next'

import { Buttons, Stack } from '@/components/admin/shared/styled'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { TextField } from '@/components/global/field'
import { Switch } from '@/components/global/switch'
import type { AdminSettings } from '@/types/admin'

import { useDefaultSettings } from './helper'

export function DefaultSettings({ settings }: { settings: AdminSettings }) {
  const { t } = useTranslation('admin')
  const form = useDefaultSettings(settings)
  return (
    <Card title={t('settings.defaults.title')} hint={t('settings.defaults.hint')}>
      <Stack as="form" onSubmit={form.submit} noValidate>
        <Switch
          label={t('settings.defaults.waiter')}
          hint={t('settings.defaults.waiterHint')}
          checked={form.waiter}
          disabled={form.saving}
          onChange={form.setWaiter}
        />
        <TextField
          label={t('settings.defaults.radius')}
          hint={t('settings.defaults.radiusHint')}
          error={form.radiusError}
          inputMode="numeric"
          value={form.radius}
          onChange={(event) => form.setRadius(event.target.value)}
        />
        <Buttons>
          <Button type="submit" variant="outline" loading={form.saving} disabled={!form.changed}>
            {t('settings.defaults.save')}
          </Button>
        </Buttons>
      </Stack>
    </Card>
  )
}
