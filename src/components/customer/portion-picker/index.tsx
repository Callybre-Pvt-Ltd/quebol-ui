import { useTranslation } from 'react-i18next'

import { formatMoney } from '@/utils/format'
import type { MenuItem } from '@/types/menu'

import { portionOptions } from './helper'
import { Amount, Label, Seg, Wrap } from './styled'

export interface PortionPickerProps {
  item: MenuItem
  currency: string
  value: string | null
  disabled?: boolean
  onChange: (variantId: string) => void
}

export function PortionPicker({
  item,
  currency,
  value,
  disabled = false,
  onChange,
}: PortionPickerProps) {
  const { t } = useTranslation('guest')
  const options = portionOptions(item)
  if (options.length === 0) return null

  return (
    <Wrap role="group" aria-label={t('dish.portion')}>
      {options.map((option) => (
        <Seg
          key={option.id}
          type="button"
          $selected={option.id === value}
          disabled={disabled}
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
        >
          <Label>{option.name}</Label>
          <Amount>{formatMoney(option.price, currency)}</Amount>
        </Seg>
      ))}
    </Wrap>
  )
}
