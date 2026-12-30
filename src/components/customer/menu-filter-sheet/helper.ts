import { PRICE_MID_MAX, PRICE_UNDER } from '@/components/customer/menu-filters/helper'
import type { DietFilter, PriceBand, PriceSort } from '@/components/customer/menu-filters/helper'
import { formatMoney } from '@/utils/format'

export interface MenuFilterSheetProps {
  open: boolean
  currency: string
  /** A pure veg venue has nothing to separate. */
  showDiet: boolean
  diet: DietFilter
  priceBand: PriceBand
  sort: PriceSort
  /** How many dishes the current choice leaves. */
  matchCount: number
  onDiet: (value: DietFilter) => void
  onPriceBand: (value: PriceBand) => void
  onSort: (value: PriceSort) => void
  onClear: () => void
  onClose: () => void
}

export function priceOptions(currency: string) {
  const under = formatMoney(PRICE_UNDER, currency)
  const over = formatMoney(PRICE_MID_MAX, currency)
  return [
    { value: 'all', key: 'menu.priceAny', values: {} },
    { value: 'under', key: 'menu.priceUnder', values: { amount: under } },
    { value: 'mid', key: 'menu.priceMid', values: { from: under, to: over } },
    { value: 'over', key: 'menu.priceOver', values: { amount: over } },
  ] as const
}

export const SORT_OPTIONS = [
  { value: 'menu', key: 'menu.sortMenu' },
  { value: 'asc', key: 'menu.sortLow' },
  { value: 'desc', key: 'menu.sortHigh' },
] as const
