import { useTranslation } from 'react-i18next'

import { PortionPicker } from '@/components/customer/portion-picker'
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
  Leader,
  MediaColumn,
  MenuLine,
  MetaTop,
  Name,
  NameButton,
  Photo,
  PortionRow,
  Price,
  SoldOut,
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
  // Nothing to show but a name and a price: set it like a line on a printed menu.
  const plain = !item.imageUrl && !item.description && !portions

  const mark = (
    <VegMark
      veg={item.isVegetarian}
      size={15}
      label={t(item.isVegetarian ? 'common:labels.veg' : 'common:labels.nonVeg')}
    />
  )
  const notes = (
    <>
      {item.isBestseller && <span>{t('dish.bestseller')}</span>}
      {quantity > 0 && hasOptions && <span>{t('dish.inCart', { count: quantity })}</span>}
    </>
  )
  const price = (
    <Price>
      {hasOptions && item.variants.length > 1
        ? t('dish.startsAt', { price: formatMoney(item.basePrice, currency) })
        : formatMoney(item.basePrice, currency)}
    </Price>
  )
  const actionNode = canAdd ? (
    hasOptions ? (
      <ActionBtn type="button" $plain={plain} onClick={onOpen}>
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
      <ActionBtn type="button" $plain={plain} aria-label={t('dish.addOne', { name: item.name })} onClick={onAdd}>
        {t('common:actions.add')}
      </ActionBtn>
    )
  ) : unavailable ? (
    <SoldOut>{unavailable}</SoldOut>
  ) : null

  return (
    <Card $dim={Boolean(unavailable)} $plain={plain}>
      <Top $plain={plain}>
        <Text>
          {!plain && (
            <MetaTop>
              {mark}
              {notes}
            </MetaTop>
          )}
          <MenuLine>
            {plain && mark}
            <Name>
              <NameButton type="button" onClick={onOpen}>
                {item.name}
              </NameButton>
            </Name>
            {plain && (
              <>
                <Leader aria-hidden />
                {price}
              </>
            )}
          </MenuLine>
          {!plain && !portions && price}
          {item.description && <Desc>{item.description}</Desc>}
          <Facts>
            {plain && notes}
            {spice && <Fact $spicy>{spice}</Fact>}
            {item.prepMinutes ? (
              <Fact>{t('dish.prep', { count: item.prepMinutes })}</Fact>
            ) : null}
            {served && <Fact>{served}</Fact>}
          </Facts>
        </Text>

        <MediaColumn $photo={Boolean(item.imageUrl)}>
          {item.imageUrl && (
            <Photo
              src={item.imageUrl}
              alt=""
              loading="lazy"
              decoding="async"
              onError={hideBrokenImage}
            />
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
