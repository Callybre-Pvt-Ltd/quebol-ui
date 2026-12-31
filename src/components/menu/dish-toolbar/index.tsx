import { Rows2, Rows3 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Checkbox } from '@/components/global/checkbox'
import { SearchInput } from '@/components/global/search-input'
import { Segmented } from '@/components/global/segmented'
import { Select } from '@/components/global/select'
import type { DishBrowser } from '@/hooks/menu/use-dish-browser/helper'
import { AVAILABILITY_FILTERS, DIET_FILTERS, DISH_SORTS } from '@/utils/menu/dish-filters'
import type { DietFilter, DishSort } from '@/utils/menu/dish-filters'

import { Bar, DensitySlot, Line, SearchSlot, SelectSlot, TickAll } from './styled'

/** Narrowing the list. Every control here changes what a bulk edit can reach. */
export function DishToolbar({ browser }: { browser: DishBrowser }) {
  const { t } = useTranslation('menuManager')
  const { filters, setFilter } = browser

  return (
    <Bar>
      <Line>
        <SearchSlot>
          <SearchInput
            value={filters.search}
            placeholder={t('filter.search')}
            onChange={(value) => setFilter('search', value)}
          />
        </SearchSlot>
        <SelectSlot>
          <Select
            value={filters.diet}
            options={DIET_FILTERS.map((value) => ({ value, label: t(`filter.diet.${value}`) }))}
            onChange={(value) => setFilter('diet', value as DietFilter)}
          />
        </SelectSlot>
        <SelectSlot>
          <Select
            value={filters.sort}
            options={DISH_SORTS.map((value) => ({ value, label: t(`filter.sort.${value}`) }))}
            onChange={(value) => setFilter('sort', value as DishSort)}
          />
        </SelectSlot>
      </Line>
      <Line>
        <TickAll $always={browser.selecting}>
          <Checkbox
            hideLabel
            label={t('bulk.selectAll')}
            checked={browser.allSelected}
            indeterminate={browser.selectedIds.length > 0 && !browser.allSelected}
            onChange={browser.toggleAll}
          />
        </TickAll>
        <Segmented
          label={t('filter.availability.label')}
          value={filters.availability}
          options={AVAILABILITY_FILTERS.map((value) => ({
            value,
            label: t(`filter.availability.${value}`),
            count: browser.counts[value],
          }))}
          onChange={(value) => setFilter('availability', value)}
        />
        <Checkbox
          label={t('filter.featured')}
          checked={filters.featured}
          onChange={(value) => setFilter('featured', value)}
        />
        {browser.filtering && (
          <Button size="sm" variant="ghost" onClick={browser.clearFilters}>
            {t('filter.clear')}
          </Button>
        )}
        <DensitySlot>
          <Segmented
            iconOnly
            label={t('filter.density.label')}
            value={browser.compact ? 'compact' : 'comfortable'}
            options={[
              { value: 'comfortable', label: t('filter.density.comfortable'), icon: Rows2 },
              { value: 'compact', label: t('filter.density.compact'), icon: Rows3 },
            ]}
            onChange={(value) => browser.setCompact(value === 'compact')}
          />
        </DensitySlot>
      </Line>
    </Bar>
  )
}
