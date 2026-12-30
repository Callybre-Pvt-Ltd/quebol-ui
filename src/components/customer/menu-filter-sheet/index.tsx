import { useTranslation } from 'react-i18next'

import { MenuFilters } from '@/components/customer/menu-filters'
import { Chip, Row } from '@/components/customer/menu-filters/styled'
import { Button } from '@/components/global/button'
import { Modal } from '@/components/global/modal'

import { priceOptions, SORT_OPTIONS } from './helper'
import type { MenuFilterSheetProps } from './helper'
import { Block, Blocks, Label } from './styled'

export function MenuFilterSheet({
  open,
  currency,
  showDiet,
  diet,
  priceBand,
  sort,
  matchCount,
  onDiet,
  onPriceBand,
  onSort,
  onClear,
  onClose,
}: MenuFilterSheetProps) {
  const { t } = useTranslation('guest')

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title={t('menu.filters')}
      footer={
        <>
          <Button variant="outline" onClick={onClear}>
            {t('menu.clear')}
          </Button>
          <Button onClick={onClose}>{t('menu.show', { count: matchCount })}</Button>
        </>
      }
    >
      <Blocks>
        {showDiet && (
          <Block>
            <Label>{t('menu.diet')}</Label>
            <MenuFilters diet={diet} onDiet={onDiet} />
          </Block>
        )}
        <Block>
          <Label>{t('menu.price')}</Label>
          <Row role="group" aria-label={t('menu.price')}>
            {priceOptions(currency).map((option) => (
              <Chip
                key={option.value}
                type="button"
                $active={priceBand === option.value}
                aria-pressed={priceBand === option.value}
                onClick={() => onPriceBand(option.value)}
              >
                {t(option.key, option.values)}
              </Chip>
            ))}
          </Row>
        </Block>
        <Block>
          <Label>{t('menu.sort')}</Label>
          <Row role="group" aria-label={t('menu.sort')}>
            {SORT_OPTIONS.map((option) => (
              <Chip
                key={option.value}
                type="button"
                $active={sort === option.value}
                aria-pressed={sort === option.value}
                onClick={() => onSort(option.value)}
              >
                {t(option.key)}
              </Chip>
            ))}
          </Row>
        </Block>
      </Blocks>
    </Modal>
  )
}
