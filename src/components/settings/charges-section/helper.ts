import { useWatch } from 'react-hook-form'

import { textOrNull, useSectionForm } from '@/hooks/settings/use-section-form/helper'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'
import type { Restaurant } from '@/types/restaurant'
import { formatMoney } from '@/utils/format'

interface ChargesValues {
  taxLabel: string
  taxPercent: string
  serviceChargePercent: string
  upiVpa: string
  upiPayeeName: string
}

const EXAMPLE = 1000

const read = (restaurant: Restaurant): ChargesValues => ({
  taxLabel: restaurant.taxLabel,
  taxPercent: String(restaurant.taxPercent),
  serviceChargePercent: String(restaurant.serviceChargePercent),
  upiVpa: restaurant.upiVpa ?? '',
  upiPayeeName: restaurant.upiPayeeName ?? '',
})

const toPatch = (values: ChargesValues): Partial<Restaurant> => ({
  taxLabel: values.taxLabel.trim(),
  taxPercent: Number(values.taxPercent) || 0,
  serviceChargePercent: Number(values.serviceChargePercent) || 0,
  upiVpa: textOrNull(values.upiVpa),
  upiPayeeName: textOrNull(values.upiPayeeName),
})

const cents = (value: number) => Math.round(value * 100) / 100

export function useChargesSection(props: SectionProps) {
  const section = useSectionForm(props, read, toPatch)
  const { form, t } = section
  const [taxLabel, taxPercent, servicePercent] = useWatch({
    control: form.control,
    name: ['taxLabel', 'taxPercent', 'serviceChargePercent'],
  })
  // The same order the API uses: service charge first, then tax on both.
  const service = cents((EXAMPLE * (Number(servicePercent) || 0)) / 100)
  const tax = cents(((EXAMPLE + service) * (Number(taxPercent) || 0)) / 100)
  const money = (value: number) => formatMoney(value, props.restaurant.currency)

  return {
    ...section,
    exampleTitle: t('charges.example', { amount: money(EXAMPLE) }),
    example: [
      { key: 'subtotal', label: t('charges.exampleSubtotal'), value: money(EXAMPLE) },
      { key: 'service', label: t('charges.exampleService'), value: money(service) },
      { key: 'tax', label: taxLabel || t('charges.taxLabel'), value: money(tax) },
      { key: 'total', label: t('charges.exampleTotal'), value: money(EXAMPLE + service + tax) },
    ],
    notBlank: (value: string) => value.trim() !== '' || t('required'),
    validPercent: (value: string) =>
      (value.trim() !== '' && Number(value) >= 0 && Number(value) <= 50) || t('charges.percentInvalid'),
  }
}
