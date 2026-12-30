import { Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { TextField } from '@/components/global/field'
import { IconButton } from '@/components/global/icon-button'
import { cleanPrice } from '@/utils/menu/price'
import type { ReviewOption } from '@/utils/menu/scan-rows'

import { replaceOption } from './helper'
import { Line } from './styled'

export interface ImportOptionsProps {
  options: ReviewOption[]
  onChange: (options: ReviewOption[]) => void
}

/** Name and price pairs of one imported dish: its sizes, or its add-ons. */
export function ImportOptions({ options, onChange }: ImportOptionsProps) {
  const { t } = useTranslation('menuManager')

  return options.map((option) => (
    <Line key={option.key}>
      <TextField
        aria-label={t('import.optionName')}
        placeholder={t('import.optionName')}
        value={option.name}
        onChange={(event) =>
          onChange(replaceOption(options, option.key, { name: event.target.value }))
        }
      />
      <TextField
        aria-label={t('size.price', { name: option.name || t('import.optionName') })}
        placeholder={t('dish.price')}
        inputMode="decimal"
        value={option.price}
        onChange={(event) =>
          onChange(replaceOption(options, option.key, { price: cleanPrice(event.target.value) }))
        }
      />
      <IconButton
        size="sm"
        tone="ghost"
        label={t('size.remove', { name: option.name || t('import.optionName') })}
        icon={<Trash2 aria-hidden />}
        onClick={() => onChange(options.filter((other) => other.key !== option.key))}
      />
    </Line>
  ))
}
