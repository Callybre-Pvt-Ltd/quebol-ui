import { Plus, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { FormField, TextField } from '@/components/global/field'
import { IconButton } from '@/components/global/icon-button'
import { Select } from '@/components/global/select'
import type { DishForm } from '@/utils/menu/dish-form'
import { cleanPrice } from '@/utils/menu/price'

import { sizeEdits } from './helper'
import { Buttons, Line, Wrap } from './styled'

export interface DishSizesProps {
  form: DishForm
  errorFor: (path: string) => string | undefined
  onChange: (patch: Partial<Pick<DishForm, 'sizes' | 'defaultSize' | 'price'>>) => void
}

/** One price, or a list of sizes each at the full price a guest pays. */
export function DishSizes({ form, errorFor, onChange }: DishSizesProps) {
  const { t } = useTranslation('menuManager')
  const { sizes } = form
  const edits = sizeEdits(sizes, form.price, onChange)

  return (
    <Wrap>
      {sizes.length === 0 ? (
        <TextField
          label={t('dish.price')}
          inputMode="decimal"
          value={form.price}
          error={errorFor('price')}
          onChange={(event) => onChange({ price: cleanPrice(event.target.value) })}
        />
      ) : (
        <>
          {sizes.map((size) => (
            <Line key={size.key}>
              <TextField
                aria-label={t('size.name')}
                placeholder={t('size.namePlaceholder')}
                value={size.name}
                error={errorFor(`${size.key}.name`)}
                onChange={(event) => edits.patch(size.key, { name: event.target.value })}
              />
              <TextField
                aria-label={t('size.price', { name: size.name || t('size.name') })}
                placeholder={t('dish.price')}
                inputMode="decimal"
                value={size.price}
                error={errorFor(`${size.key}.price`)}
                onChange={(event) =>
                  edits.patch(size.key, { price: cleanPrice(event.target.value) })
                }
              />
              <IconButton
                type="button"
                size="sm"
                tone="ghost"
                label={t('size.remove', { name: size.name || t('size.name') })}
                icon={<Trash2 aria-hidden />}
                onClick={() => edits.remove(size.key)}
              />
            </Line>
          ))}
          {sizes.length > 1 && (
            <FormField label={t('size.first')} hint={t('size.firstHint')}>
              <Select
                value={edits.first(form.defaultSize)}
                options={sizes.map((size) => ({
                  value: size.key,
                  label: size.name || t('size.unnamed'),
                }))}
                onChange={(defaultSize) => onChange({ defaultSize })}
              />
            </FormField>
          )}
        </>
      )}
      <Buttons>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          leftIcon={<Plus aria-hidden />}
          onClick={edits.add}
        >
          {sizes.length === 0 ? t('size.start') : t('size.add')}
        </Button>
        {sizes.length === 0 && (
          <Button type="button" size="sm" variant="ghost" onClick={edits.addHalfFull}>
            {t('size.halfFull')}
          </Button>
        )}
      </Buttons>
    </Wrap>
  )
}
