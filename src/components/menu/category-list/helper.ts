import type { TFunction } from 'i18next'

import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import { useReorder } from '@/hooks/menu/use-reorder/helper'
import type { MenuCategoryGroup } from '@/types/menu'

export type NamedCategory = MenuCategoryGroup & { id: string }

export interface CategoryListProps {
  groups: MenuCategoryGroup[]
  activeId: string | null
  onOpen: (id: string | null) => void
  onReorder: (ids: string[]) => void
  onRename: (group: NamedCategory) => void
  onVisibility: (group: NamedCategory) => void
  onDelete: (group: NamedCategory) => void
}

function actionsFor(
  group: NamedCategory,
  index: number,
  count: number,
  t: TFunction<['menuManager', 'common']>,
): ActionMenuItem[] {
  return [
    { id: 'rename', label: t('category.rename') },
    { id: 'visibility', label: t(group.isActive === false ? 'category.show' : 'category.hide') },
    { id: 'up', label: t('moveUp'), disabled: index === 0 },
    { id: 'down', label: t('moveDown'), disabled: index === count - 1 },
    { id: 'delete', label: t('category.delete'), danger: true },
  ]
}

export function useCategoryList(
  props: CategoryListProps,
  t: TFunction<['menuManager', 'common']>,
) {
  const reorder = useReorder(props.onReorder)
  const named = props.groups.filter((group): group is NamedCategory => group.id !== null)
  const ids = named.map((group) => group.id)

  const shift = (index: number, delta: number) => {
    const next = [...ids]
    const [moved] = next.splice(index, 1)
    next.splice(index + delta, 0, moved)
    props.onReorder(next)
  }

  return {
    reorder,
    total: props.groups.reduce((sum, group) => sum + group.items.length, 0),
    rows: named.map((group, index) => ({
      group,
      actions: actionsFor(group, index, named.length, t),
      onPick: (action: string) => {
        if (action === 'rename') props.onRename(group)
        if (action === 'visibility') props.onVisibility(group)
        if (action === 'up') shift(index, -1)
        if (action === 'down') shift(index, 1)
        if (action === 'delete') props.onDelete(group)
      },
    })),
  }
}
