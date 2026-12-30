import { useTranslation } from 'react-i18next'

import { Stack, Text } from '@/components/admin/shared/styled'
import { Button } from '@/components/global/button'
import { FormField, TextArea } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Select } from '@/components/global/select'
import type { AdminVenue } from '@/types/admin'

import { useSupportDialog } from './helper'

/** The only way into a restaurant somebody else runs: a reason, a time limit, and a record of both. */
export function SupportDialog({ venue, onClose }: { venue: AdminVenue; onClose: () => void }) {
  const { t } = useTranslation(['admin', 'common'])
  const dialog = useSupportDialog(venue.id, onClose)
  return (
    <Modal
      open
      size="sm"
      onClose={onClose}
      onSubmit={dialog.submit}
      busy={dialog.busy}
      title={t('supportAccess.title', { name: venue.name })}
      footer={
        <>
          <Button type="button" variant="outline" disabled={dialog.busy} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={dialog.busy}>
            {t('supportAccess.start')}
          </Button>
        </>
      }
    >
      <Stack>
        <Text>{t('supportAccess.body')}</Text>
        <Notice tone="info">{t('supportAccess.logged')}</Notice>
        <TextArea
          label={t('supportAccess.reason')}
          placeholder={t('supportAccess.reasonPlaceholder')}
          error={dialog.reasonError}
          rows={3}
          maxLength={300}
          value={dialog.reason}
          onChange={(event) => dialog.setReason(event.target.value)}
        />
        <FormField label={t('supportAccess.duration')}>
          <Select value={dialog.minutes} options={dialog.durations} onChange={dialog.setMinutes} />
        </FormField>
        {dialog.replaces && (
          <Notice tone="warning">{t('supportAccess.replaces', { name: dialog.replaces })}</Notice>
        )}
        {dialog.error && <Notice tone="danger">{dialog.error}</Notice>}
      </Stack>
    </Modal>
  )
}
