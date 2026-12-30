import { useTranslation } from 'react-i18next'

import { OwnerPicker } from '@/components/admin/owner-picker'
import { Stack } from '@/components/admin/shared/styled'
import { Button } from '@/components/global/button'
import { FormField, TextArea, TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Select } from '@/components/global/select'
import type { AdminVenue } from '@/types/admin'

import { useVenueForm } from './helper'

export function VenueForm({ venue, onClose }: { venue: AdminVenue | null; onClose: () => void }) {
  const { t } = useTranslation(['admin', 'common'])
  const state = useVenueForm(venue, onClose)
  return (
    <Modal
      open
      size="md"
      onClose={onClose}
      onSubmit={state.submit}
      busy={state.busy}
      title={venue ? t('venueForm.editTitle', { name: venue.name }) : t('venueForm.createTitle')}
      description={venue ? undefined : t('venueForm.createHint')}
      footer={
        <>
          <Button type="button" variant="outline" disabled={state.busy} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={state.busy}>
            {venue ? t('venueForm.save') : t('venueForm.create')}
          </Button>
        </>
      }
    >
      <Stack>
        {!venue && (
          <FormField label={t('venueForm.owner')} error={state.ownerError}>
            <OwnerPicker value={state.owner} onChange={state.setOwner} />
          </FormField>
        )}
        <TextField
          label={t('venueForm.name')}
          error={state.nameError}
          maxLength={160}
          value={state.form.name}
          onChange={(event) => state.set('name')(event.target.value)}
        />
        <FormField label={t('venueForm.kind')}>
          <Select
            value={state.form.venueKind}
            options={state.kinds}
            onChange={state.set('venueKind')}
          />
        </FormField>
        <TextField
          label={t('venueForm.phone')}
          type="tel"
          maxLength={32}
          value={state.form.phone}
          onChange={(event) => state.set('phone')(event.target.value)}
        />
        <TextArea
          label={t('venueForm.address')}
          rows={2}
          maxLength={1000}
          value={state.form.address}
          onChange={(event) => state.set('address')(event.target.value)}
        />
        {venue && (
          <TextArea
            label={t('venueForm.description')}
            rows={3}
            maxLength={2000}
            value={state.form.description}
            onChange={(event) => state.set('description')(event.target.value)}
          />
        )}
        {state.error && <Notice tone="danger">{state.error}</Notice>}
      </Stack>
    </Modal>
  )
}
