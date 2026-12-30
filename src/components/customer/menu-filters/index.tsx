import { useTranslation } from 'react-i18next'

import { VegMark } from '@/components/global/veg-mark'

import type { DietFilter } from './helper'
import { Chip, Row } from './styled'

export interface MenuFiltersProps {
  diet: DietFilter
  onDiet: (value: DietFilter) => void
}

export function MenuFilters({ diet, onDiet }: MenuFiltersProps) {
  const { t } = useTranslation(['guest', 'common'])

  return (
    <Row role="group" aria-label={t('menu.diet')}>
      <Chip
        type="button"
        $active={diet === 'all'}
        aria-pressed={diet === 'all'}
        onClick={() => onDiet('all')}
      >
        {t('common:labels.all', 'All')}
      </Chip>
      <Chip
        type="button"
        $active={diet === 'veg'}
        $kind="veg"
        aria-pressed={diet === 'veg'}
        onClick={() => onDiet(diet === 'veg' ? 'all' : 'veg')}
      >
        <VegMark veg size={13} />
        {t('common:labels.veg')}
      </Chip>
      <Chip
        type="button"
        $active={diet === 'nonveg'}
        $kind="nonveg"
        aria-pressed={diet === 'nonveg'}
        onClick={() => onDiet(diet === 'nonveg' ? 'all' : 'nonveg')}
      >
        <VegMark veg={false} size={13} />
        {t('common:labels.nonVeg')}
      </Chip>
    </Row>
  )
}
