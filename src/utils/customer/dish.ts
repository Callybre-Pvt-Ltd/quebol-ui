import type { MenuAddon, MenuAddonGroup, MenuItem } from '@/types/menu'
import { isPortionItem } from '@/utils/menu/portion'

export interface AddonSection {
  /** Null for the add-ons that belong to no group. */
  group: MenuAddonGroup | null
  addons: MenuAddon[]
}

const bySortOrder = (left: { sortOrder: number }, right: { sortOrder: number }) =>
  left.sortOrder - right.sortOrder

/** Choice groups in the venue's order, then the loose extras. */
export function addonSections(item: MenuItem): AddonSection[] {
  const groups = [...(item.addonGroups ?? [])].sort(bySortOrder)
  const known = new Set(groups.map((group) => group.id))
  const sections: AddonSection[] = groups.map((group) => ({
    group,
    addons: item.addons.filter((addon) => addon.groupId === group.id).sort(bySortOrder),
  }))
  const loose = item.addons.filter((addon) => !addon.groupId || !known.has(addon.groupId))
  if (loose.length > 0) sections.push({ group: null, addons: [...loose].sort(bySortOrder) })
  return sections.filter((section) => section.addons.length > 0)
}

export function pickedIn(section: AddonSection, addonIds: string[]): number {
  return section.addons.filter((addon) => addonIds.includes(addon.id)).length
}

/** The first group whose rule the choice does not meet yet. */
export function unmetGroup(item: MenuItem, addonIds: string[]): MenuAddonGroup | null {
  const section = addonSections(item).find(
    ({ group, addons }) =>
      group !== null && pickedIn({ group, addons }, addonIds) < group.minSelect,
  )
  return section?.group ?? null
}

/**
 * Whether tapping Add has to open the details sheet.
 *
 * Half and Full are chosen on the card itself, so a dish whose only choice is
 * the portion goes straight into the cart: one tap, no sheet.
 */
export function itemHasOptions(item: MenuItem): boolean {
  if (item.addons.length > 0) return true
  return item.variants.length > 0 && !isPortionItem(item)
}

/** Older cached menus have no window field; the plain switch is all there is to go on. */
export function isOrderable(item: MenuItem): boolean {
  return item.isOrderableNow ?? item.isAvailable
}

/** Names of the size and extras on a line, for the small print under the dish. */
export function chosenOptions(
  item: MenuItem,
  variantId: string | null,
  addonIds: string[],
): string[] {
  const variant = item.variants.find((entry) => entry.id === variantId)
  return [
    variant?.name,
    ...addonIds.map((id) => item.addons.find((addon) => addon.id === id)?.name),
  ].filter((name): name is string => Boolean(name))
}
