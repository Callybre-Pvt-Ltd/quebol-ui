import { Button } from '@/components/global/button'
import { FormField, TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Select } from '@/components/global/select'
import { Fields } from '@/components/settings/section-form/styled'

import { useAddVenue } from './helper'

export function AddVenue({ onClose }: { onClose: () => void }) {
  const { t, ...form } = useAddVenue(onClose)

  return (
    <Modal
      open
      size="sm"
      title={t('account.addTitle')}
      busy={form.saving}
      onClose={onClose}
      onSubmit={form.submit}
      footer={
        <>
          <Button type="button" variant="outline" disabled={form.saving} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={form.saving}>
            {t('account.addSubmit')}
          </Button>
        </>
      }
    >
      <Fields>
        {form.failure && <Notice tone="danger">{form.failure}</Notice>}
        <TextField
          autoFocus
          label={t('account.addName')}
          hint={t('account.addNameHint')}
          maxLength={160}
          value={form.name}
          error={form.nameError}
          onChange={(event) => form.setName(event.target.value)}
        />
        <FormField label={t('profile.kind')}>
          <Select value={form.venueKind} options={form.kindOptions} onChange={form.setVenueKind} />
        </FormField>
      </Fields>
    </Modal>
  )
}
