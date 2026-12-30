import { useWatch } from 'react-hook-form'

import { textOrNull, useSectionForm } from '@/hooks/settings/use-section-form/helper'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'
import type { Restaurant } from '@/types/restaurant'

interface ProfileValues {
  name: string
  venueKind: Restaurant['venueKind']
  cuisine: string
  description: string
  phone: string
  address: string
  isPureVeg: boolean
}

const KINDS = ['RESTAURANT', 'CAFE', 'HOTEL'] as const

const read = (restaurant: Restaurant): ProfileValues => ({
  name: restaurant.name,
  venueKind: restaurant.venueKind,
  cuisine: restaurant.cuisine ?? '',
  description: restaurant.description ?? '',
  phone: restaurant.phone ?? '',
  address: restaurant.address ?? '',
  isPureVeg: restaurant.isPureVeg,
})

const toPatch = (values: ProfileValues): Partial<Restaurant> => ({
  name: values.name.trim(),
  venueKind: values.venueKind,
  cuisine: textOrNull(values.cuisine),
  description: textOrNull(values.description),
  phone: textOrNull(values.phone),
  address: textOrNull(values.address),
  isPureVeg: values.isPureVeg,
})

export function useProfileSection(props: SectionProps) {
  const section = useSectionForm(props, read, toPatch)
  const { form, t } = section
  const [venueKind, isPureVeg] = useWatch({ control: form.control, name: ['venueKind', 'isPureVeg'] })
  return {
    ...section,
    venueKind,
    isPureVeg,
    kindOptions: KINDS.map((value) => ({ value, label: t(`kind.${value}`) })),
    setKind: (value: string) =>
      form.setValue('venueKind', value as Restaurant['venueKind'], { shouldDirty: true }),
    setPureVeg: (value: boolean) => form.setValue('isPureVeg', value, { shouldDirty: true }),
    notBlank: (value: string) => value.trim() !== '' || t('required'),
  }
}
