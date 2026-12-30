import { Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { MenuItem } from '@/types/menu'
import { formatMoney } from '@/utils/format'
import { hideBrokenImage } from '@/utils/image'

import { useCartUpsells } from './helper'
import { Info, Label, Name, Price, Rail, Suggestion, Thumb, Wrap } from './styled'

export interface UpsellRowProps {
  slug: string
  currency: string
  itemsById: Map<string, MenuItem>
  onAdd: (item: MenuItem) => void
}

export function UpsellRow({ slug, currency, itemsById, onAdd }: UpsellRowProps) {
  const { t } = useTranslation(['guest', 'common'])
  const suggestions = useCartUpsells(slug, itemsById)

  if (suggestions.length === 0) return null

  return (
    <Wrap aria-label={t('upsell.title')}>
      <Label>{t('upsell.title')}</Label>
      <Rail>
        {suggestions.map((item) => (
          <Suggestion
            key={item.id}
            type="button"
            aria-label={t('dish.addOne', { name: item.name })}
            onClick={() => onAdd(item)}
          >
            {item.imageUrl && <Thumb src={item.imageUrl} alt="" loading="lazy" onError={hideBrokenImage} />}
            <Info>
              <Name>{item.name}</Name>
              <Price>{formatMoney(item.basePrice, currency)}</Price>
            </Info>
            <Plus aria-hidden />
          </Suggestion>
        ))}
      </Rail>
    </Wrap>
  )
}
