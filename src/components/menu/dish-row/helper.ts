import type { TFunction } from 'i18next'

import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import type { ReorderHandlers } from '@/hooks/menu/use-reorder/helper'
import type { MenuItem } from '@/types/menu'

export type DishAction = 'edit' | 'feature' | 'up' | 'down' | 'delete'

/** Stable across renders, so a long menu only redraws the rows that changed. */
export interface DishRowHandlers {
  open: (id: string) => void
  toggle: (id: string) => void
  setAvailable: (item: MenuItem, isAvailable: boolean) => void
  setPrice: (item: MenuItem, price: number) => void
  act: (item: MenuItem, action: DishAction) => void
}

export interface DishRowProps {
  item: MenuItem
  currency: string
  selected: boolean
  selecting: boolean
  compact: boolean
  dragging: boolean
  /** Null when the list is filtered or sorted, where a position means nothing. */
  reorder: ReorderHandlers | null
  isFirst: boolean
  isLast: boolean
  handlers: DishRowHandlers
}

export function dishActions(
  { item, reorder, isFirst, isLast }: DishRowProps,
  t: TFunction<['menuManager', 'common']>,
): ActionMenuItem[] {
  return [
    { id: 'edit', label: t('dish.edit') },
    { id: 'feature', label: t(item.isFeatured ? 'dish.unfeature' : 'dish.feature') },
    ...(reorder
      ? [
          { id: 'up', label: t('moveUp'), disabled: isFirst },
          { id: 'down', label: t('moveDown'), disabled: isLast },
        ]
      : []),
    { id: 'delete', label: t('dish.delete'), danger: true },
  ]
}
