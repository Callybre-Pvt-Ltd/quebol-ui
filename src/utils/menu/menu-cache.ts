import type { BulkItemsPayload, Category, MenuCategoryGroup, MenuItem } from '@/types/menu'
import { withRow, withoutRow } from '@/utils/rows'

/** The menu with a dish as just saved, in the category it now belongs to. */
export function withDish(groups: MenuCategoryGroup[], dish: MenuItem): MenuCategoryGroup[] {
  return groups.map((group) => ({
    ...group,
    items: group.id === dish.categoryId ? withRow(group.items, dish) : withoutRow(group.items, dish.id),
  }))
}

export function withCategory(groups: MenuCategoryGroup[], saved: Category): MenuCategoryGroup[] {
  const { id, name, sortOrder, isActive } = saved
  return groups.some((group) => group.id === id)
    ? groups.map((group) => (group.id === id ? { ...group, name, sortOrder, isActive } : group))
    : [...groups, { id, name, sortOrder, isActive, items: [] }]
}

const CHANGES: Partial<Record<BulkItemsPayload['action'], Partial<MenuItem>>> = {
  SET_AVAILABLE: { isAvailable: true },
  SET_UNAVAILABLE: { isAvailable: false },
  SET_FEATURED: { isFeatured: true },
  UNSET_FEATURED: { isFeatured: false },
}

/** What a bulk edit did, except new prices: the server rounds those. */
export function withBulk(
  groups: MenuCategoryGroup[],
  { itemIds, action, categoryId }: BulkItemsPayload,
): MenuCategoryGroup[] {
  const ids = new Set(itemIds)
  if (action === 'DELETE') {
    return groups.map((group) => ({ ...group, items: group.items.filter((item) => !ids.has(item.id)) }))
  }
  if (action === 'MOVE_CATEGORY' && categoryId) {
    return groups
      .flatMap((group) => group.items)
      .filter((item) => ids.has(item.id))
      .reduce((next, item) => withDish(next, { ...item, categoryId }), groups)
  }
  const change = CHANGES[action]
  if (!change) return groups
  return groups.map((group) => ({
    ...group,
    items: group.items.map((item) => (ids.has(item.id) ? { ...item, ...change } : item)),
  }))
}
