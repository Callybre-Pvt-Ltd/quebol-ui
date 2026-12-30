import { Clock, Flame, Plus, SlidersHorizontal, UtensilsCrossed } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PortionPicker } from '@/components/customer/portion-picker'
import { Badge } from '@/components/global/badge'
import { QuantityControl } from '@/components/global/quantity-control'
import { VegMark } from '@/components/global/veg-mark'
import type { MenuItem } from '@/types/menu'
import { itemHasOptions } from '@/utils/customer/dish'
import { formatMoney } from '@/utils/format'
import { isPortionItem } from '@/utils/menu/portion'
import { hideBrokenImage } from '@/utils/image'

import { spiceLabel, unavailableLabel, windowLabel } from './helper'
import {
  ActionAnchor,
  ActionBtn,
  Card,
  Desc,
  Fact,
  Facts,
  InCart,
  MediaColumn,
  MediaPlaceholder,
  MetaTop,
  Name,
  NameButton,
  Photo,
  PhotoFrame,
  PortionRow,
  Price,
  Text,
  Top,
} from './styled'

export interface FoodCardProps {
  item: MenuItem
  currency: string
  quantity: number
  /** Browsing only: no way to add anything. */
  readOnly: boolean
  portionId: string | null
  onPortion: (variantId: string) => void
  onAdd: () => void
  onDecrement: () => void
  onOpen: () => void
}

export function FoodCard({
  item,
  currency,
  quantity,
  readOnly,
  portionId,
  onPortion,
  onAdd,
  onDecrement,
  onOpen,
}: FoodCardProps) {
  const { t } = useTranslation(['guest', 'common'])
  const unavailable = unavailableLabel(t, item)
  const spice = spiceLabel(t, item)
  const served = unavailable ? null : windowLabel(t, item)
  const hasOptions = itemHasOptions(item)
  const portions = isPortionItem(item)
  const canAdd = !readOnly && !unavailable

  const actionNode = canAdd ? (
    hasOptions ? (
      <ActionBtn type="button" onClick={onOpen} $primary>
        <SlidersHorizontal aria-hidden />
        {t('dish.customise')}
      </ActionBtn>
    ) : quantity > 0 ? (
      <QuantityControl
        size="sm"
        value={quantity}
        onIncrement={onAdd}
        onDecrement={onDecrement}
      />
    ) : (
      <ActionBtn
        type="button"
        $primary
        aria-label={t('dish.addOne', { name: item.name })}
        onClick={onAdd}
      >
        <Plus aria-hidden />
        {t('common:actions.add')}
      </ActionBtn>
    )
  ) : unavailable ? (
    <Badge>{unavailable}</Badge>
  ) : null

  return (
    <Card $dim={Boolean(unavailable)}>
      <Top>
        <Text>
          <MetaTop>
            <VegMark
              veg={item.isVegetarian}
              size={15}
              label={t(item.isVegetarian ? 'common:labels.veg' : 'common:labels.nonVeg')}
            />
            {item.isBestseller && <Badge tone="brand">{t('dish.bestseller')}</Badge>}
            {quantity > 0 && hasOptions && (
              <InCart>{t('dish.inCart', { count: quantity })}</InCart>
            )}
          </MetaTop>
          <Name>
            <NameButton type="button" onClick={onOpen}>
              {item.name}
            </NameButton>
          </Name>
          {!portions && (
            <Price>
              {hasOptions && item.variants.length > 1
                ? t('dish.startsAt', { price: formatMoney(item.basePrice, currency) })
                : formatMoney(item.basePrice, currency)}
            </Price>
          )}
          {item.description && <Desc>{item.description}</Desc>}
          <Facts>
            {item.prepMinutes ? (
              <Fact>
                <Clock aria-hidden />
                {t('dish.prep', { count: item.prepMinutes })}
              </Fact>
            ) : null}
            {spice && (
              <Fact $spicy>
                <Flame aria-hidden />
                {spice}
              </Fact>
            )}
            {served && <Fact>{served}</Fact>}
          </Facts>
        </Text>

        <MediaColumn>
          {item.imageUrl ? (
            <PhotoFrame>
              <Photo
                src={item.imageUrl}
                alt=""
                loading="lazy"
                decoding="async"
                onError={hideBrokenImage}
              />
            </PhotoFrame>
          ) : (
            <MediaPlaceholder aria-hidden $veg={item.isVegetarian}>
              <UtensilsCrossed />
            </MediaPlaceholder>
          )}
          {actionNode && <ActionAnchor $over={Boolean(item.imageUrl)}>{actionNode}</ActionAnchor>}
        </MediaColumn>
      </Top>

      {portions && (
        <PortionRow>
          <PortionPicker
            item={item}
            currency={currency}
            value={portionId}
            disabled={!canAdd}
            onChange={onPortion}
          />
        </PortionRow>
      )}
    </Card>
  )
}
