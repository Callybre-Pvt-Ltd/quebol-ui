import { Clock, Star } from 'lucide-react'
import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/global/action-menu'
import { Badge } from '@/components/global/badge'
import { Checkbox } from '@/components/global/checkbox'
import { Switch } from '@/components/global/switch'
import { VegMark } from '@/components/global/veg-mark'
import { DragHandle } from '@/components/menu/drag-handle'
import { PriceEdit } from '@/components/menu/price-edit'
import { renderCategoryIcon } from '@/utils/menu/category-icon'
import { priceLabel } from '@/utils/menu/price'

import { dishActions } from './helper'
import type { DishAction, DishRowProps } from './helper'
import {
  Copy,
  Desc,
  HandleSlot,
  MenuSlot,
  Name,
  NameLine,
  Price,
  Row,
  SizedPrice,
  SwitchSlot,
  Tags,
  Thumb,
  TickSlot,
} from './styled'

export const DishRow = memo(function DishRow(props: DishRowProps) {
  const { item, currency, selected, selecting, compact, dragging, reorder, handlers } = props
  const { t } = useTranslation(['menuManager', 'common'])
  const hours =
    item.availableFrom && item.availableUntil
      ? `${item.availableFrom}–${item.availableUntil}`
      : null

  return (
    <Row data-reorder-id={item.id} $selected={selected} $dragging={dragging} $compact={compact}>
      <HandleSlot>
        {reorder && (
          <DragHandle label={t('dish.reorder', { name: item.name })} reorder={reorder} />
        )}
      </HandleSlot>
      <TickSlot $always={selecting}>
        <Checkbox
          hideLabel
          label={t('dish.select', { name: item.name })}
          checked={selected}
          onChange={() => handlers.toggle(item.id)}
        />
      </TickSlot>
      <Thumb aria-hidden $faded={!item.isAvailable} $compact={compact}>
        {item.imageUrl ? (
          <img src={item.imageUrl} alt="" loading="lazy" />
        ) : (
          renderCategoryIcon(item.name, 18)
        )}
      </Thumb>
      <Copy
        type="button"
        $compact={compact}
        aria-label={t('dish.editFor', { name: item.name })}
        onClick={() => handlers.open(item.id)}
      >
        <NameLine>
          <VegMark veg={item.isVegetarian} size={14} />
          <Name $faded={!item.isAvailable}>{item.name}</Name>
        </NameLine>
        {item.description && <Desc $compact={compact}>{item.description}</Desc>}
      </Copy>
      <Tags>
        {!item.isAvailable && <Badge tone="danger">{t('dish.soldOut')}</Badge>}
        {item.isFeatured && (
          <Badge tone="brand" icon={<Star aria-hidden />}>
            {t('dish.featured')}
          </Badge>
        )}
        {hours && <Badge icon={<Clock aria-hidden />}>{hours}</Badge>}
        {item.variants.length > 0 && (
          <Badge>{t('dish.sizes', { count: item.variants.length })}</Badge>
        )}
        {item.addons.length > 0 && (
          <Badge>{t('dish.addons', { count: item.addons.length })}</Badge>
        )}
      </Tags>
      <Price>
        {item.variants.length > 0 ? (
          <SizedPrice
            type="button"
            title={t('dish.sizedPrice')}
            aria-label={t('dish.editSizes', { name: item.name })}
            onClick={() => handlers.open(item.id)}
          >
            {priceLabel(item, currency)}
          </SizedPrice>
        ) : (
          <PriceEdit
            price={item.basePrice}
            text={priceLabel(item, currency)}
            label={t('dish.changePrice', { name: item.name })}
            onSave={(price) => handlers.setPrice(item, price)}
          />
        )}
      </Price>
      <SwitchSlot>
        <Switch
          hideLabel
          label={t('dish.availableFor', { name: item.name })}
          checked={item.isAvailable}
          onChange={(next) => handlers.setAvailable(item, next)}
        />
      </SwitchSlot>
      <MenuSlot>
        <ActionMenu
          label={t('dish.actions', { name: item.name })}
          items={dishActions(props, t)}
          onPick={(action) => handlers.act(item, action as DishAction)}
        />
      </MenuSlot>
    </Row>
  )
})
