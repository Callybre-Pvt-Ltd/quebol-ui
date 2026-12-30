import type { DishForm, AddonGroupRow } from '@/utils/menu/dish-form'
import { newGroup } from '@/utils/menu/dish-form'

/** What a group's limits mean, in the words a guest would use. */
export function ruleOf(group: AddonGroupRow): { key: string; min: number; max: number } {
  const min = Number(group.minSelect || 0)
  const max = Number(group.maxSelect || 0)
  if (!max) return { key: min ? 'atLeast' : 'any', min, max }
  if (min === max) return { key: 'exactly', min, max }
  return { key: min ? 'between' : 'upTo', min, max }
}

export function groupEdits(
  groups: AddonGroupRow[],
  onChange: (groups: DishForm['groups']) => void,
) {
  return {
    add: () => onChange([...groups, newGroup()]),
    remove: (key: string) => onChange(groups.filter((group) => group.key !== key)),
    patch: (key: string, change: Partial<AddonGroupRow>) =>
      onChange(groups.map((group) => (group.key === key ? { ...group, ...change } : group))),
  }
}
