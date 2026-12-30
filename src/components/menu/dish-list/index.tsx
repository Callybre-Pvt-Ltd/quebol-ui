import { EyeOff, Plus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { DishRow } from '@/components/menu/dish-row'
import type { DishRowHandlers } from '@/components/menu/dish-row/helper'
import { useReorder } from '@/hooks/menu/use-reorder/helper'
import type { DishBrowser } from '@/hooks/menu/use-dish-browser/helper'

import { Block, Count, Empty, Head, List, Rows, Title } from './styled'

export interface DishListProps {
  browser: DishBrowser
  currency: string
  handlers: DishRowHandlers
  onReorder: (ids: string[]) => void
  onAdd: (categoryId: string) => void
  onShowCategory: (categoryId: string) => void
}

export function DishList({
  browser,
  currency,
  handlers,
  onReorder,
  onAdd,
  onShowCategory,
}: DishListProps) {
  const { t } = useTranslation('menuManager')
  const reorder = useReorder(onReorder)

  return (
    <List>
      {browser.sections.map(({ group, items }) => {
        const { id } = group
        const hidden = group.isActive === false
        return (
          <Block key={id ?? 'none'} aria-label={group.name}>
            <Head>
              <Title>{group.name}</Title>
              <Count>{t('dishCount', { count: items.length })}</Count>
              {hidden && <Badge icon={<EyeOff aria-hidden />}>{t('category.hiddenTag')}</Badge>}
              {id && hidden && (
                <Button size="sm" variant="ghost" onClick={() => onShowCategory(id)}>
                  {t('category.show')}
                </Button>
              )}
              {id && !hidden && (
                <Button
                  size="sm"
                  variant="ghost"
                  leftIcon={<Plus aria-hidden />}
                  aria-label={t('dish.addTo', { name: group.name })}
                  onClick={() => onAdd(id)}
                >
                  {t('dish.add')}
                </Button>
              )}
            </Head>
            {items.length === 0 ? (
              <Empty>{t('category.empty')}</Empty>
            ) : (
              <Rows data-reorder-list>
                {items.map((item, index) => (
                  <DishRow
                    key={item.id}
                    item={item}
                    currency={currency}
                    selected={browser.selected.has(item.id)}
                    selecting={browser.selecting}
                    dragging={reorder.draggingId === item.id}
                    reorder={browser.canReorder && id && items.length > 1 ? reorder.handle : null}
                    isFirst={index === 0}
                    isLast={index === items.length - 1}
                    handlers={handlers}
                  />
                ))}
              </Rows>
            )}
          </Block>
        )
      })}
    </List>
  )
}
