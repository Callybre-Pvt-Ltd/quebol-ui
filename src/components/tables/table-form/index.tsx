import { Button } from '@/components/global/button'
import { FormField, TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'

import { useTableForm } from './helper'
import type { TableFormProps } from './helper'
import { Fields, Pair } from './styled'

export function TableForm(props: TableFormProps) {
  const form = useTableForm(props)
  const { t, errors } = form

  return (
    <Modal
      open={props.open}
      size="sm"
      title={form.editing ? t('form.editTitle') : t('form.addTitle')}
      busy={form.saving}
      onClose={props.onClose}
      onSubmit={form.submit}
      footer={
        <>
          <Button type="button" variant="outline" disabled={form.saving} onClick={props.onClose}>
            {t('common:actions.cancel')}
          </Button>
          <Button type="submit" loading={form.saving}>
            {form.submitLabel}
          </Button>
        </>
      }
    >
      <Fields>
        {form.failure && <Notice tone="danger">{form.failure}</Notice>}
        {!form.editing && (
          <Pair>
            <FormField label={t('form.kind')}>
              <Segmented
                label={t('form.kind')}
                value={form.kind}
                options={form.kindOptions}
                onChange={form.setKind}
              />
            </FormField>
            <FormField label={t('form.mode')}>
              <Segmented
                label={t('form.mode')}
                value={form.mode}
                options={form.modeOptions}
                onChange={form.setMode}
              />
            </FormField>
          </Pair>
        )}
        {form.several ? (
          <Pair>
            <TextField
              label={t('form.first')}
              inputMode="numeric"
              value={form.number}
              error={errors.number}
              onChange={(event) => form.setNumber(event.target.value)}
            />
            <TextField
              label={t('form.count')}
              hint={t('form.countHint')}
              inputMode="numeric"
              value={form.count}
              error={errors.count}
              onChange={(event) => form.setCount(event.target.value)}
            />
          </Pair>
        ) : (
          <Pair>
            <TextField
              label={t('form.number')}
              hint={t('form.numberHint')}
              maxLength={32}
              value={form.number}
              error={errors.number}
              onChange={(event) => form.setNumber(event.target.value)}
            />
            <TextField
              label={t('form.label')}
              hint={t('form.labelHint')}
              maxLength={120}
              value={form.label}
              error={errors.label}
              onChange={(event) => form.setLabel(event.target.value)}
            />
          </Pair>
        )}
        <Pair>
          <TextField
            label={t('form.seats')}
            inputMode="numeric"
            value={form.seats}
            error={errors.seats}
            onChange={(event) => form.setSeats(event.target.value)}
          />
          <TextField
            label={t('form.area')}
            hint={t('form.areaHint')}
            maxLength={60}
            value={form.area}
            onChange={(event) => form.setArea(event.target.value)}
          />
        </Pair>
      </Fields>
    </Modal>
  )
}
