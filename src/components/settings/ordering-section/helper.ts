import { useWatch } from 'react-hook-form'

import { textOrNull, useSectionForm } from '@/hooks/settings/use-section-form/helper'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'
import type { Restaurant } from '@/types/restaurant'

interface OrderingValues {
  orderingEnabled: boolean
  orderingPausedNote: string
  minOrderAmount: string
  defaultPrepMinutes: string
  announcement: string
  waiterCallEnabled: boolean
}

const read = (restaurant: Restaurant): OrderingValues => ({
  orderingEnabled: restaurant.orderingEnabled,
  orderingPausedNote: restaurant.orderingPausedNote ?? '',
  minOrderAmount: String(restaurant.minOrderAmount),
  defaultPrepMinutes: restaurant.defaultPrepMinutes === null ? '' : String(restaurant.defaultPrepMinutes),
  announcement: restaurant.announcement ?? '',
  waiterCallEnabled: restaurant.waiterCallEnabled,
})

const toPatch = (values: OrderingValues): Partial<Restaurant> => ({
  orderingEnabled: values.orderingEnabled,
  orderingPausedNote: textOrNull(values.orderingPausedNote),
  minOrderAmount: Number(values.minOrderAmount) || 0,
  defaultPrepMinutes: values.defaultPrepMinutes ? Number(values.defaultPrepMinutes) : null,
  announcement: textOrNull(values.announcement),
  waiterCallEnabled: values.waiterCallEnabled,
})

export function useOrderingSection(props: SectionProps) {
  const section = useSectionForm(props, read, toPatch)
  const { form, t } = section
  const [orderingEnabled, waiterCallEnabled] = useWatch({
    control: form.control,
    name: ['orderingEnabled', 'waiterCallEnabled'],
  })
  return {
    ...section,
    orderingEnabled,
    waiterCallEnabled,
    setEnabled: (value: boolean) => form.setValue('orderingEnabled', value, { shouldDirty: true }),
    setWaiter: (value: boolean) => form.setValue('waiterCallEnabled', value, { shouldDirty: true }),
    validAmount: (value: string) => Number(value) >= 0 || t('ordering.amountInvalid'),
    validPrep: (value: string) =>
      value === '' ||
      (Number.isInteger(Number(value)) && Number(value) >= 1 && Number(value) <= 240) ||
      t('ordering.prepInvalid'),
  }
}
