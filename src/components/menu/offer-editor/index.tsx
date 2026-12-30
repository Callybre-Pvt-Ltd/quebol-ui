import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { DateField } from '@/components/global/date-field'
import { FormField, TextArea, TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'
import { Select } from '@/components/global/select'
import { Switch } from '@/components/global/switch'
import type { OfferKind } from '@/types/offer'
import { cleanPrice, cleanWhole } from '@/utils/menu/price'
import { OFFER_KINDS } from '@/utils/offers/offer-form'

import { useOfferEditor } from './helper'
import type { OfferEditorProps } from './helper'
import { ErrorText, Fields, Pair } from './styled'

export function OfferEditor(props: OfferEditorProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const editor = useOfferEditor(props)
  const { form, set, errorFor, busy } = editor

  return (
    <>
      <Modal
        open
        side="right"
        size="md"
        title={props.offer ? t('offer.editTitle') : t('offer.newTitle')}
        busy={busy}
        onClose={editor.requestClose}
        onSubmit={editor.submit}
        footer={
          <>
            <Button type="button" variant="outline" disabled={busy} onClick={editor.requestClose}>
              {t('common:actions.cancel')}
            </Button>
            <Button type="submit" loading={busy} disabled={!editor.dirty}>
              {props.offer ? t('offer.save') : t('offer.create')}
            </Button>
          </>
        }
      >
        <Fields>
          {editor.saveError && <Notice tone="danger">{editor.saveError}</Notice>}
          <FormField label={t('offer.kind')} hint={t(`offer.tips.${form.kind}`)}>
            <Select
              value={form.kind}
              options={OFFER_KINDS.map((kind) => ({ value: kind, label: t(`offer.kinds.${kind}`) }))}
              onChange={(value) => editor.setKind(value as OfferKind)}
            />
          </FormField>
          <TextField
            data-autofocus
            label={t('offer.name')}
            placeholder={t('offer.namePlaceholder')}
            value={form.title}
            error={errorFor('title')}
            onChange={(event) => set('title', event.target.value)}
          />
          {editor.byItems && (
            <FormField label={t('offer.valueKind')}>
              <Segmented
                label={t('offer.valueKind')}
                value={form.valueKind}
                options={[
                  { value: 'PERCENT', label: t('offer.asPercent') },
                  { value: 'AMOUNT', label: t('offer.asAmount') },
                ]}
                onChange={(value) => set('valueKind', value)}
              />
            </FormField>
          )}
          <Pair>
            <TextField
              label={editor.byPercent ? t('offer.percentOff') : t('offer.amountOff')}
              hint={form.kind === 'BOGO' ? t('offer.blankIsFree') : undefined}
              inputMode="decimal"
              value={form.value}
              error={errorFor('value')}
              onChange={(event) => set('value', cleanPrice(event.target.value))}
            />
            {!editor.byItems && (
              <TextField
                label={t('offer.minOrder')}
                placeholder={t('offer.noMinimum')}
                inputMode="decimal"
                value={form.minOrderAmount}
                onChange={(event) => set('minOrderAmount', cleanPrice(event.target.value))}
              />
            )}
          </Pair>
          {editor.byItems && (
            <Pair>
              <TextField
                label={t('offer.minItems')}
                inputMode="numeric"
                value={form.minItemCount}
                error={errorFor('minItemCount')}
                onChange={(event) => set('minItemCount', cleanWhole(event.target.value))}
              />
              <TextField
                label={t('offer.maxItems')}
                placeholder={t('addon.noLimit')}
                inputMode="numeric"
                value={form.maxItemCount}
                error={errorFor('maxItemCount')}
                onChange={(event) => set('maxItemCount', cleanWhole(event.target.value))}
              />
            </Pair>
          )}
          <TextField
            label={t('offer.code')}
            hint={t('offer.codeHint')}
            placeholder={t('offer.codePlaceholder')}
            autoCapitalize="characters"
            value={form.couponCode}
            onChange={(event) => set('couponCode', event.target.value.toUpperCase())}
          />
          <Notice tone="info" title={t('offer.guestGets')}>
            {editor.sentence}
          </Notice>
          <Pair>
            <DateField
              label={t('offer.starts')}
              placeholder={t('offer.anyDate')}
              value={editor.starts}
              onChange={editor.setStarts}
            />
            <DateField
              label={t('offer.ends')}
              placeholder={t('offer.anyDate')}
              value={editor.ends}
              onChange={editor.setEnds}
            />
          </Pair>
          {errorFor('endsAt') && <ErrorText role="alert">{errorFor('endsAt')}</ErrorText>}
          <TextArea
            label={t('offer.description')}
            rows={2}
            value={form.description}
            onChange={(event) => set('description', event.target.value)}
          />
          <TextArea
            label={t('offer.terms')}
            rows={2}
            value={form.terms}
            onChange={(event) => set('terms', event.target.value)}
          />
          <Switch
            label={t('offer.active')}
            hint={t('offer.activeHint')}
            checked={form.isActive}
            onChange={(value) => set('isActive', value)}
          />
        </Fields>
      </Modal>
      <ConfirmDialog
        open={editor.leaving}
        title={t('dish.discardTitle')}
        message={t('offer.discardHint')}
        confirmLabel={t('dish.discard')}
        confirmVariant="danger"
        onClose={editor.stay}
        onConfirm={props.onClose}
      />
    </>
  )
}
