import { useTranslation } from 'react-i18next'

import { Buttons, Stack, Text } from '@/components/admin/shared/styled'
import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { FormField, TextArea } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'
import type { AdminSettings } from '@/types/admin'

import { useAnnouncement } from './helper'

export function AnnouncementSettings({ settings }: { settings: AdminSettings }) {
  const { t } = useTranslation('admin')
  const form = useAnnouncement(settings)
  return (
    <Card
      title={t('settings.announcement.title')}
      hint={t('settings.announcement.hint')}
      actions={form.live && <Badge tone="success">{t('settings.announcement.live')}</Badge>}
    >
      <Stack as="form" onSubmit={form.submit} noValidate>
        <TextArea
          label={t('settings.announcement.text')}
          placeholder={t('settings.announcement.placeholder')}
          error={form.textError}
          rows={2}
          maxLength={280}
          value={form.text}
          onChange={(event) => form.setText(event.target.value)}
        />
        <FormField label={t('settings.announcement.tone')}>
          <Segmented
            label={t('settings.announcement.tone')}
            value={form.tone}
            options={form.tones}
            onChange={form.setTone}
          />
        </FormField>
        <FormField label={t('settings.announcement.preview')}>
          {form.preview ? (
            <Notice tone={form.tone === 'WARNING' ? 'warning' : 'info'}>{form.preview}</Notice>
          ) : (
            <Text>{t('settings.announcement.previewEmpty')}</Text>
          )}
        </FormField>
        <Buttons>
          <Button
            type="submit"
            variant="outline"
            loading={form.saving}
            disabled={form.live && !form.changed}
          >
            {form.live ? t('settings.announcement.update') : t('settings.announcement.publish')}
          </Button>
          {form.live && (
            <Button type="button" variant="ghost" disabled={form.saving} onClick={form.remove}>
              {t('settings.announcement.remove')}
            </Button>
          )}
        </Buttons>
      </Stack>
    </Card>
  )
}
