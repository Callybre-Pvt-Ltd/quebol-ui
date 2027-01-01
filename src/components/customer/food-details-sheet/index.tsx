import { useTranslation } from 'react-i18next'

import { spiceLabel, unavailableLabel, windowLabel } from '@/components/customer/food-card/helper'
import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { TextArea } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { QuantityControl } from '@/components/global/quantity-control'
import { VegMark } from '@/components/global/veg-mark'
import { ROUTES } from '@/constants/site'
import type { DishTarget } from '@/hooks/customer/use-dish-sheet/helper'
import type { AddToCartInput } from '@/lib/cart/lines'
import { formatMoney } from '@/utils/format'
import { libraryPhotoId } from '@/utils/menu/dish-photo-match'
import { isPortionItem } from '@/utils/menu/portion'
import { hideBrokenImage } from '@/utils/image'

import { groupDomId, groupRule, NOTE_LIMIT, useFoodDetails } from './helper'
import {
  AddSlot,
  Content,
  Cover,
  Desc,
  Facts,
  FootRow,
  Group,
  Legend,
  Mark,
  Option,
  OptionName,
  OptionPrice,
  Options,
  PhotoNote,
  Problem,
  Rule,
} from './styled'

export interface FoodDetailsSheetProps {
  target: DishTarget
  currency: string
  readOnly?: boolean
  onClose: () => void
  onConfirm: (input: AddToCartInput) => void
}

/** Mount with a `key` per opening, so every dish starts from its own defaults. */
export function FoodDetailsSheet({
  target,
  currency,
  readOnly = false,
  onClose,
  onConfirm,
}: FoodDetailsSheetProps) {
  const { t } = useTranslation(['guest', 'common'])
  const sheet = useFoodDetails(target, onConfirm)
  const { item } = sheet
  const unavailable = unavailableLabel(t, item)
  const served = unavailable ? null : windowLabel(t, item)
  const spice = spiceLabel(t, item)
  const libraryPhoto = libraryPhotoId(item.imageUrl)
  const locked = readOnly || Boolean(unavailable)
  const priced = (price: number) => (price > 0 ? `+${formatMoney(price, currency)}` : t('dish.free'))

  return (
    <Modal
      open
      onClose={onClose}
      title={item.name}
      footer={
        locked ? undefined : (
          <FootRow>
            <QuantityControl
              value={sheet.quantity}
              onIncrement={sheet.increment}
              onDecrement={sheet.decrement}
            />
            <AddSlot>
              <Button size="lg" fullWidth onClick={sheet.confirm}>
                {t(sheet.editing ? 'dish.save' : 'dish.add', {
                  price: formatMoney(sheet.total, currency),
                })}
              </Button>
            </AddSlot>
          </FootRow>
        )
      }
    >
      <Content>
        {item.imageUrl && <Cover src={item.imageUrl} alt="" onError={hideBrokenImage} />}
        {libraryPhoto && (
          <PhotoNote>
            {t('dish.referencePhoto')}{' '}
            <a href={`${ROUTES.photoCredits}#${libraryPhoto}`} target="_blank" rel="noreferrer">
              {t('dish.photoCredit')}
            </a>
          </PhotoNote>
        )}

        <Facts>
          <VegMark veg={item.isVegetarian} size={16} />
          <span>
            {item.isVegan
              ? t('common:labels.vegan')
              : t(item.isVegetarian ? 'common:labels.veg' : 'common:labels.nonVeg')}
          </span>
          {spice && <span>{spice}</span>}
          {item.prepMinutes ? <span>{t('dish.prepLong', { count: item.prepMinutes })}</span> : null}
          {served && <span>{served}</span>}
          {unavailable && <Badge tone="warning">{unavailable}</Badge>}
        </Facts>

        {item.description && <Desc>{item.description}</Desc>}

        {item.ingredients && (
          <Group as="section">
            <Legend as="h3">{t('dish.ingredients')}</Legend>
            <Desc>{item.ingredients}</Desc>
          </Group>
        )}

        {item.variants.length > 0 && (
          <Group>
            <Legend>
              {t(isPortionItem(item) ? 'dish.portion' : 'dish.size')}
              <Rule>{t('dish.pickExactly', { count: 1 })}</Rule>
            </Legend>
            <Options>
              {item.variants.map((variant) => (
                <Option key={variant.id} $selected={sheet.variantId === variant.id} $off={locked}>
                  <input
                    type="radio"
                    name="dish-size"
                    checked={sheet.variantId === variant.id}
                    disabled={locked}
                    onChange={() => sheet.setVariantId(variant.id)}
                  />
                  <Mark $round $on={sheet.variantId === variant.id} aria-hidden />
                  <OptionName>{variant.name}</OptionName>
                  <OptionPrice>
                    {formatMoney(item.basePrice + variant.priceDelta, currency)}
                  </OptionPrice>
                </Option>
              ))}
            </Options>
          </Group>
        )}

        {sheet.sections.map((section) => {
          const single = section.group?.maxSelect === 1
          const full = sheet.isFull(section)
          return (
            <Group
              key={section.group?.id ?? 'loose'}
              id={section.group ? groupDomId(section.group.id) : undefined}
            >
              <Legend>
                {section.group?.name ?? t('dish.extras')}
                {section.group && (
                  <Rule>
                    {groupRule(t, section.group)}
                    {', '}
                    {t(
                      section.group.minSelect > 0 ? 'dish.required' : 'dish.optional',
                    ).toLowerCase()}
                  </Rule>
                )}
              </Legend>
              {sheet.isUnmet(section) && section.group && (
                <Problem role="alert">{t('dish.unmet', { group: section.group.name })}</Problem>
              )}
              <Options>
                {section.addons.map((addon) => {
                  const on = sheet.addonIds.includes(addon.id)
                  const off = locked || !addon.isAvailable || (full && !on)
                  return (
                    <Option key={addon.id} $selected={on} $off={off}>
                      <input
                        type="checkbox"
                        checked={on}
                        disabled={off}
                        onChange={() => sheet.toggleAddon(section, addon.id)}
                      />
                      <Mark $round={single} $on={on} aria-hidden />
                      <OptionName>{addon.name}</OptionName>
                      <OptionPrice>
                        {addon.isAvailable ? priced(addon.price) : t('dish.unavailableAddon')}
                      </OptionPrice>
                    </Option>
                  )
                })}
              </Options>
            </Group>
          )
        })}

        {!locked && (
          <TextArea
            label={t('dish.notes')}
            placeholder={t('dish.notesPlaceholder')}
            rows={2}
            maxLength={NOTE_LIMIT}
            value={sheet.notes}
            onChange={(event) => sheet.setNotes(event.target.value)}
          />
        )}
      </Content>
    </Modal>
  )
}
