import { ChevronDown, Plus, Trash2 } from 'lucide-react'
import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { Checkbox } from '@/components/global/checkbox'
import { TextArea, TextField } from '@/components/global/field'
import { IconButton } from '@/components/global/icon-button'
import { Select } from '@/components/global/select'
import { ImportOptions } from '@/components/menu/import-options'
import { DIETS } from '@/utils/menu/dish-form'
import type { Diet } from '@/utils/menu/dish-form'
import { cleanPrice } from '@/utils/menu/price'

import { sizeSummary, useImportRow } from './helper'
import type { ImportRowProps } from './helper'
import {
  Actions,
  CategorySlot,
  Details,
  DietSlot,
  Flags,
  NameSlot,
  Options,
  OptionsTitle,
  PriceSlot,
  Problems,
  Row,
  SizesButton,
  TickSlot,
} from './styled'

export const ImportRow = memo(function ImportRow(props: ImportRowProps) {
  const { row, duplicate, showConfidence, categoryOptions } = props
  const { t } = useTranslation('menuManager')
  const view = useImportRow(props)
  const { change, problems } = view
  const name = row.name || t('import.unnamed')

  return (
    <Row $selected={row.selected}>
      <TickSlot>
        <Checkbox
          hideLabel
          label={t('import.include', { name })}
          checked={row.selected}
          onChange={(selected) => change({ selected })}
        />
      </TickSlot>
      <NameSlot>
        <TextField
          aria-label={t('dish.name')}
          placeholder={t('dish.name')}
          value={row.name}
          onChange={(event) => change({ name: event.target.value })}
        />
      </NameSlot>
      <CategorySlot>
        <Select
          value={row.category}
          placeholder={t('dish.category')}
          options={categoryOptions}
          onChange={view.pickCategory}
        />
      </CategorySlot>
      <PriceSlot>
        {row.sizes.length > 0 ? (
          <SizesButton type="button" aria-expanded={view.open} onClick={view.toggle}>
            {sizeSummary(row)}
          </SizesButton>
        ) : (
          <TextField
            aria-label={t('dish.price')}
            placeholder={t('dish.price')}
            inputMode="decimal"
            value={row.price}
            onChange={(event) => change({ price: cleanPrice(event.target.value) })}
          />
        )}
      </PriceSlot>
      <DietSlot>
        <Select
          value={row.diet}
          placeholder={t('dish.diet')}
          options={DIETS.map((value) => ({ value, label: t(`diet.${value}`) }))}
          onChange={(value) => change({ diet: value as Diet })}
        />
      </DietSlot>
      <Actions>
        <IconButton
          size="sm"
          tone="ghost"
          label={t('import.details', { name })}
          aria-expanded={view.open}
          icon={<ChevronDown aria-hidden />}
          onClick={view.toggle}
        />
        <IconButton
          size="sm"
          tone="ghost"
          label={t('import.removeRow', { name })}
          icon={<Trash2 aria-hidden />}
          onClick={() => props.onRemove(row.rowId)}
        />
      </Actions>
      <Flags>
        {duplicate && <Badge tone="warning">{t(`import.duplicate.${duplicate}`)}</Badge>}
        {showConfidence && row.confidence && row.confidence !== 'HIGH' && (
          <Badge tone={row.confidence === 'LOW' ? 'danger' : 'warning'}>
            {t(`import.confidence.${row.confidence}`)}
          </Badge>
        )}
        {row.addons.length > 0 && <Badge>{t('dish.addons', { count: row.addons.length })}</Badge>}
        {(problems.length > 0 || row.failure) && (
          <Problems role="alert">
            {row.failure
              ? t(`import.failure.${row.failure}`)
              : problems.map((problem) => t(`import.problem.${problem}`)).join(' ')}
          </Problems>
        )}
      </Flags>
      {view.open && (
        <Details>
          <TextArea
            label={t('dish.description')}
            rows={2}
            value={row.description}
            onChange={(event) => change({ description: event.target.value })}
          />
          <Options>
            <OptionsTitle>{t('import.sizes')}</OptionsTitle>
            <ImportOptions options={row.sizes} onChange={view.setSizes} />
            <Button size="sm" variant="ghost" leftIcon={<Plus aria-hidden />} onClick={view.addSize}>
              {row.sizes.length === 0 ? t('size.start') : t('size.add')}
            </Button>
          </Options>
          {row.addons.length > 0 && (
            <Options>
              <OptionsTitle>{t('addon.title')}</OptionsTitle>
              <ImportOptions options={row.addons} onChange={view.setAddons} />
            </Options>
          )}
        </Details>
      )}
    </Row>
  )
})
