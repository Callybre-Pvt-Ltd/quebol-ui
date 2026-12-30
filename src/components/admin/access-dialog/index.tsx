import { useTranslation } from 'react-i18next'

import { Stack } from '@/components/admin/shared/styled'
import { VenueAccess } from '@/components/admin/venue-access'
import { Button } from '@/components/global/button'
import { DateField } from '@/components/global/date-field'
import { FormField, TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'
import type { AdminVenue } from '@/types/admin'

import { useAccessDialog } from './helper'

/** How long a restaurant may keep using the app. Says what will happen before it does. */
export function AccessDialog({ venue, onClose }: { venue: AdminVenue; onClose: () => void }) {
  const { t } = useTranslation(['admin', 'common'])
  const dialog = useAccessDialog(venue, onClose)
  return (
    <Modal
      open
      size="md"
      onClose={onClose}
      onSubmit={dialog.submit}
      busy={dialog.busy}
      title={t('access.title', { name: venue.name })}
      description={t('access.hint')}
      footer={
        <>
          <Button type="button" variant="outline" disabled={dialog.busy} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" variant={dialog.ending ? 'danger' : 'primary'} loading={dialog.busy}>
            {dialog.submitLabel}
          </Button>
        </>
      }
    >
      <Stack>
        <VenueAccess venue={venue} />
        <FormField label={t('access.mode')}>
          <Segmented
            label={t('access.mode')}
            value={dialog.mode}
            options={dialog.modes}
            onChange={dialog.setMode}
          />
        </FormField>
        {dialog.mode === 'extend' && (
          <FormField label={t('access.months')}>
            <Segmented
              label={t('access.months')}
              value={dialog.preset}
              options={dialog.presets}
              onChange={dialog.setPreset}
            />
          </FormField>
        )}
        {dialog.mode === 'until' && (
          <FormField error={dialog.dateError}>
            <DateField label={t('access.date')} value={dialog.until} onChange={dialog.setUntil} />
          </FormField>
        )}
        {dialog.result && (
          <Notice tone={dialog.ending ? 'warning' : 'info'}>{dialog.result}</Notice>
        )}
        <TextField
          label={t('access.note')}
          hint={t('access.noteHint')}
          placeholder={t('access.notePlaceholder')}
          maxLength={500}
          value={dialog.note}
          onChange={(event) => dialog.setNote(event.target.value)}
        />
        {dialog.error && <Notice tone="danger">{dialog.error}</Notice>}
      </Stack>
    </Modal>
  )
}
