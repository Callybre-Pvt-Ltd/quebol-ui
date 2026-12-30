import { useTranslation } from 'react-i18next'

import type { PaymentMethod } from '@/types/order'

import { PAY_OPTIONS } from './helper'
import { Copy, Hint, Label, Option, Options } from './styled'

interface PayChoiceProps {
  value: PaymentMethod
  disabled: boolean
  onChange: (method: PaymentMethod) => void
}

export function PayChoice({ value, disabled, onChange }: PayChoiceProps) {
  const { t } = useTranslation('guest')

  return (
    <Options role="radiogroup" aria-label={t('cart.payTitle')}>
      {PAY_OPTIONS.map(({ method, icon: Icon, labelKey, hintKey }) => (
        <Option key={method} $active={value === method}>
          <input
            type="radio"
            name="pay-method"
            checked={value === method}
            disabled={disabled}
            onChange={() => onChange(method)}
          />
          <Icon aria-hidden />
          <Copy>
            <Label>{t(labelKey)}</Label>
            <Hint>{t(hintKey)}</Hint>
          </Copy>
        </Option>
      ))}
    </Options>
  )
}
