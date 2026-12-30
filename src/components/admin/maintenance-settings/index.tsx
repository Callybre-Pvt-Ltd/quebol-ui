import { useTranslation } from 'react-i18next'

import { ConfirmAction } from '@/components/admin/confirm-action'
import { Buttons, Stack, Text } from '@/components/admin/shared/styled'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { TextArea } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import { adminApi } from '@/lib/api/admin'
import type { AdminSettings } from '@/types/admin'

import { EFFECTS, useMaintenance } from './helper'
import { Effects } from './styled'

export function MaintenanceSettings({ settings }: { settings: AdminSettings }) {
  const { t } = useTranslation('admin')
  const state = useMaintenance(settings)
  const on = settings.maintenanceMode
  return (
    <Card title={t('settings.maintenance.title')} hint={t('settings.maintenance.hint')}>
      <Stack as="form" onSubmit={state.submit} noValidate>
        {on ? (
          <Notice tone="warning">{t('settings.maintenance.on')}</Notice>
        ) : (
          <Text>{t('settings.maintenance.off')}</Text>
        )}
        <TextArea
          label={t('settings.maintenance.message')}
          hint={t('settings.maintenance.messageHint')}
          rows={2}
          maxLength={280}
          value={state.message}
          onChange={(event) => state.setMessage(event.target.value)}
        />
        <Buttons>
          <Button type="submit" variant="outline" loading={state.saving} disabled={!state.changed}>
            {t('settings.maintenance.saveMessage')}
          </Button>
          <Button type="button" variant={on ? 'primary' : 'danger'} onClick={state.ask}>
            {on ? t('settings.maintenance.turnOff') : t('settings.maintenance.turnOn')}
          </Button>
        </Buttons>
      </Stack>
      {state.asking && (
        <ConfirmAction
          title={on ? t('settings.maintenance.offTitle') : t('settings.maintenance.onTitle')}
          message={on ? t('settings.maintenance.offBody') : t('settings.maintenance.onBody')}
          confirmLabel={on ? t('settings.maintenance.turnOff') : t('settings.maintenance.turnOn')}
          confirmVariant={on ? 'primary' : 'danger'}
          word={on ? undefined : t('settings.maintenance.word')}
          done={on ? t('settings.maintenance.offDone') : t('settings.maintenance.onDone')}
          run={() => adminApi.updateSettings({ maintenanceMode: !on })}
          onClose={state.close}
        >
          {!on && (
            <Effects>
              {EFFECTS.map((effect) => (
                <li key={effect}>{t(`settings.maintenance.effects.${effect}`)}</li>
              ))}
            </Effects>
          )}
        </ConfirmAction>
      )}
    </Card>
  )
}
