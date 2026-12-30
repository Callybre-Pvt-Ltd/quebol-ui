import { Plus, UtensilsCrossed } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { unavailableLabel } from '@/components/customer/food-card/helper'
import { VegMark } from '@/components/global/veg-mark'
import type { MenuItem } from '@/types/menu'
import { formatMoney } from '@/utils/format'
import { hideBrokenImage } from '@/utils/image'

import {
  Foot,
  Name,
  Photo,
  PhotoFallback,
  PlusPill,
  Price,
  Rail,
  Section,
  Text,
  Tile,
  Title,
} from './styled'

export interface DishRailProps {
  title: string
  items: MenuItem[]
  currency: string
  onOpen: (item: MenuItem) => void
}

/** A short sideways row that opens dishes. Adding happens in the sheet. */
export function DishRail({ title, items, currency, onOpen }: DishRailProps) {
  const { t } = useTranslation('guest')
  if (items.length === 0) return null

  return (
    <Section aria-label={title}>
      <Title>{title}</Title>
      <Rail>
        {items.map((item) => {
          const soldOut = unavailableLabel(t, item)
          return (
            <Tile key={item.id} type="button" onClick={() => onOpen(item)}>
              {item.imageUrl ? (
                <Photo
                  src={item.imageUrl}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={hideBrokenImage}
                />
              ) : (
                <PhotoFallback aria-hidden $veg={item.isVegetarian}>
                  <UtensilsCrossed />
                </PhotoFallback>
              )}
              <Text>
                <Name>
                  <VegMark veg={item.isVegetarian} size={13} />
                  <span>{item.name}</span>
                </Name>
                <Foot>
                  <Price>{soldOut ?? formatMoney(item.basePrice, currency)}</Price>
                  {!soldOut && (
                    <PlusPill aria-hidden>
                      <Plus />
                    </PlusPill>
                  )}
                </Foot>
              </Text>
            </Tile>
          )
        })}
      </Rail>
    </Section>
  )
}
