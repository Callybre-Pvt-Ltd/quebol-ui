import { useTranslation } from 'react-i18next'

import { DishImage } from '@/components/dashboard/dish-image'
import { UpsellPicker } from '@/components/dashboard/upsell-picker'
import { Button } from '@/components/global/button'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { FormField, TextArea, TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'
import { Select } from '@/components/global/select'
import { Skeleton } from '@/components/global/skeleton'
import { Switch } from '@/components/global/switch'
import { DishAddons } from '@/components/menu/dish-addons'
import { DishPreview } from '@/components/menu/dish-preview'
import { DishSizes } from '@/components/menu/dish-sizes'
import { DIETS } from '@/utils/menu/dish-form'
import { cleanWhole } from '@/utils/menu/price'

import { SPICE_LEVELS, useDishEditor } from './helper'
import type { DishEditorProps } from './helper'
import {
  Aside,
  AsideTitle,
  Columns,
  Fields,
  FootEnd,
  FootNote,
  FootStart,
  Hours,
  Pair,
  Section,
  SectionHint,
  SectionTitle,
} from './styled'

export function DishEditor(props: DishEditorProps) {
  const { t } = useTranslation(['menuManager', 'common'])
  const editor = useDishEditor(props)
  const { form, set, errorFor, saved, busy } = editor

  return (
    <>
      <Modal
        open
        side="right"
        size="xl"
        title={saved ? t('dish.editTitle') : t('dish.newTitle')}
        busy={busy}
        onClose={editor.requestClose}
        onSubmit={editor.submit}
        footer={
          <>
            <FootStart>
              {saved && (
                <Button
                  type="button"
                  variant="ghost"
                  disabled={busy}
                  onClick={() => props.onDelete(saved)}
                >
                  {t('dish.delete')}
                </Button>
              )}
              {editor.showErrors && <FootNote role="alert">{t('dish.fixErrors')}</FootNote>}
            </FootStart>
            <FootEnd>
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={editor.requestClose}
              >
                {t('common:actions.cancel')}
              </Button>
              <Button type="submit" loading={busy} disabled={!editor.dirty}>
                {saved ? t('dish.save') : t('dish.create')}
              </Button>
            </FootEnd>
          </>
        }
      >
        <Columns>
          <Fields>
            {editor.problems.length > 0 && (
              <Notice tone="danger" title={editor.partial ? t('dish.partlySaved') : undefined}>
                {editor.problems.join(' ')}
              </Notice>
            )}
            <Section>
              <TextField
                data-autofocus={saved ? undefined : true}
                label={t('dish.name')}
                placeholder={t('dish.namePlaceholder')}
                value={form.name}
                error={errorFor('name')}
                onChange={(event) => set('name', event.target.value)}
              />
              <TextArea
                label={t('dish.description')}
                placeholder={t('dish.descriptionPlaceholder')}
                value={form.description}
                rows={3}
                onChange={(event) => set('description', event.target.value)}
              />
              <FormField label={t('dish.category')} error={errorFor('categoryId')}>
                <Select
                  value={form.categoryId}
                  options={editor.categoryOptions}
                  placeholder={t('dish.categoryPlaceholder')}
                  onChange={(value) => set('categoryId', value)}
                />
              </FormField>
              <FormField label={t('dish.photo')}>
                <DishImage
                  src={editor.imageUrl}
                  onPick={editor.pickPhoto}
                  onRemove={editor.removePhoto}
                />
              </FormField>
            </Section>

            <Section>
              <SectionTitle>{t('dish.priceSection')}</SectionTitle>
              <DishSizes form={form} errorFor={errorFor} onChange={editor.patch} />
            </Section>

            <Section>
              <SectionTitle>{t('dish.dietSection')}</SectionTitle>
              <FormField label={t('dish.diet')}>
                <Segmented
                  label={t('dish.diet')}
                  value={form.diet}
                  options={DIETS.map((value) => ({ value, label: t(`diet.${value}`) }))}
                  onChange={(value) => set('diet', value)}
                />
              </FormField>
              <Pair>
                <FormField label={t('dish.spice')}>
                  <Select
                    value={String(form.spiceLevel)}
                    options={SPICE_LEVELS.map((level) => ({
                      value: String(level),
                      label: t(`spice.${level}`),
                    }))}
                    onChange={(value) => set('spiceLevel', Number(value))}
                  />
                </FormField>
                <TextField
                  label={t('dish.prep')}
                  placeholder={t('dish.prepPlaceholder')}
                  inputMode="numeric"
                  value={form.prepMinutes}
                  error={errorFor('prepMinutes')}
                  onChange={(event) => set('prepMinutes', cleanWhole(event.target.value))}
                />
              </Pair>
              <TextArea
                label={t('dish.ingredients')}
                placeholder={t('dish.ingredientsPlaceholder')}
                hint={t('dish.ingredientsHint')}
                value={form.ingredients}
                error={errorFor('ingredients')}
                rows={2}
                onChange={(event) => set('ingredients', event.target.value)}
              />
            </Section>

            <Section>
              <SectionTitle>{t('dish.availabilitySection')}</SectionTitle>
              <Switch
                label={t('dish.available')}
                hint={t('dish.availableHint')}
                checked={form.isAvailable}
                onChange={(value) => set('isAvailable', value)}
              />
              <Switch
                label={t('dish.featured')}
                hint={t('dish.featuredHint')}
                checked={form.isFeatured}
                onChange={(value) => set('isFeatured', value)}
              />
              <Switch
                label={t('dish.scheduled')}
                hint={t('dish.scheduledHint')}
                checked={form.scheduled}
                onChange={(value) => set('scheduled', value)}
              />
              {form.scheduled && (
                <Hours>
                  <TextField
                    type="time"
                    label={t('dish.from')}
                    value={form.availableFrom}
                    error={errorFor('availableFrom')}
                    onChange={(event) => set('availableFrom', event.target.value)}
                  />
                  <TextField
                    type="time"
                    label={t('dish.until')}
                    value={form.availableUntil}
                    error={errorFor('availableUntil')}
                    onChange={(event) => set('availableUntil', event.target.value)}
                  />
                </Hours>
              )}
            </Section>

            <Section>
              <SectionTitle>{t('addon.title')}</SectionTitle>
              <SectionHint>{t('addon.hint')}</SectionHint>
              <DishAddons
                groups={form.groups}
                addons={form.addons}
                errorFor={errorFor}
                onGroups={(groups) => set('groups', groups)}
                onAddons={(addons) => set('addons', addons)}
              />
            </Section>

            <Section>
              <SectionTitle>{t('upsell.title')}</SectionTitle>
              <SectionHint>{t(saved ? 'upsell.hint' : 'upsell.hintNew')}</SectionHint>
              {editor.upsellsLoading ? (
                <Skeleton height="40px" />
              ) : (
                <UpsellPicker
                  selected={editor.upsellIds}
                  candidates={editor.candidates}
                  onChange={editor.setUpsells}
                />
              )}
            </Section>
          </Fields>

          <Aside aria-label={t('dish.preview')}>
            <AsideTitle>{t('dish.preview')}</AsideTitle>
            <DishPreview
              item={editor.preview}
              currency={props.currency}
              primaryColor={props.primaryColor}
            />
            <SectionHint>{t('dish.previewHint')}</SectionHint>
          </Aside>
        </Columns>
      </Modal>
      <ConfirmDialog
        open={editor.leaving}
        title={t('dish.discardTitle')}
        message={t('dish.discardHint')}
        confirmLabel={t('dish.discard')}
        confirmVariant="danger"
        onClose={editor.stay}
        onConfirm={editor.discard}
      />
    </>
  )
}
