import type { MenuItem } from '@/types/menu'

export const MAX_UPSELLS = 4

export function pickerState(selected: string[], candidates: MenuItem[]) {
  return {
    /** A pairing with a dish that has since been deleted is left out, not named wrongly. */
    chosen: selected.flatMap((id) => candidates.find((dish) => dish.id === id) ?? []),
    available: candidates
      .filter((dish) => !selected.includes(dish.id))
      .map((dish) => ({ value: dish.id, label: dish.name })),
    atLimit: selected.length >= MAX_UPSELLS,
  }
}
