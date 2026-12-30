import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { FormField, TextArea, TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Select } from '@/components/global/select'

import { useRequestForm } from './helper'
import { Fields } from './styled'

export function RequestForm({
  restaurantId,
  onClose,
}: {
  restaurantId: string
  onClose: () => void
}) {
  const { t } = useTranslation(['admin', 'common'])
  const form = useRequestForm(restaurantId, onClose)
  return (
    <Modal
      open
      size="md"
      onClose={onClose}
      onSubmit={form.submit}
      busy={form.busy}
      title={t('help.form.title')}
      description={t('help.form.hint')}
      footer={
        <>
          <Button type="button" variant="outline" disabled={form.busy} onClick={onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={form.busy}>
            {t('help.form.send')}
          </Button>
        </>
      }
    >
      <Fields>
        <FormField label={t('help.form.category')}>
          <Select value={form.category} options={form.categories} onChange={form.setCategory} />
        </FormField>
        <TextField
          label={t('help.form.subject')}
          placeholder={t('help.form.subjectPlaceholder')}
          error={form.subjectError}
          maxLength={120}
          value={form.subject}
          onChange={(event) => form.setSubject(event.target.value)}
        />
        <TextArea
          label={t('help.form.message')}
          placeholder={t('help.form.messagePlaceholder')}
          hint={t('help.form.messageHint')}
          error={form.messageError}
          rows={6}
          maxLength={2000}
          value={form.message}
          onChange={(event) => form.setMessage(event.target.value)}
        />
        {form.error && <Notice tone="danger">{form.error}</Notice>}
      </Fields>
    </Modal>
  )
}
