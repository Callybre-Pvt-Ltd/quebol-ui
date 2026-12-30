import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Select } from '@/components/global/select'
import type { MenuItem } from '@/types/menu'

import { MAX_UPSELLS, pickerState } from './helper'
import { Chip, Chips, Hint, Wrap } from './styled'

export interface UpsellPickerProps {
  selected: string[]
  candidates: MenuItem[]
  onChange: (ids: string[]) => void
}

/** Dishes to suggest beside this one. Saved with the dish. */
export function UpsellPicker({ selected, candidates, onChange }: UpsellPickerProps) {
  const { t } = useTranslation('menuManager')
  const { chosen, available, atLimit } = pickerState(selected, candidates)

  if (candidates.length === 0) return <Hint>{t('upsell.none')}</Hint>
  return (
    <Wrap>
      {chosen.length > 0 && (
        <Chips>
          {chosen.map((dish) => (
            <li key={dish.id}>
              <Chip
                type="button"
                aria-label={t('upsell.remove', { name: dish.name })}
                onClick={() => onChange(selected.filter((id) => id !== dish.id))}
              >
                <span>{dish.name}</span>
                <X aria-hidden />
              </Chip>
            </li>
          ))}
        </Chips>
      )}
      <Select
        value=""
        placeholder={atLimit ? t('upsell.limit', { count: MAX_UPSELLS }) : t('upsell.add')}
        disabled={atLimit || available.length === 0}
        options={available}
        onChange={(id) => onChange([...selected, id])}
      />
    </Wrap>
  )
}
