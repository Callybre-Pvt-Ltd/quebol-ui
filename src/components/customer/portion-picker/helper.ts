import type { MenuItem, MenuVariant } from '@/types/menu'
import { FULL_NAME, HALF_NAME } from '@/utils/menu/portion'

export interface PortionOption {
  id: string
  name: string
  price: number
}

const ORDER = [HALF_NAME.toLowerCase(), FULL_NAME.toLowerCase()]

function rank(variant: MenuVariant): number {
  const index = ORDER.indexOf(variant.name.toLowerCase())
  return index === -1 ? ORDER.length : index
}

/** Half always sits on the left, whatever order the kitchen saved them in. */
export function portionOptions(item: MenuItem): PortionOption[] {
  return [...item.variants]
    .sort((a, b) => rank(a) - rank(b) || a.sortOrder - b.sortOrder)
    .map((variant) => ({
      id: variant.id,
      name: variant.name,
      price: item.basePrice + variant.priceDelta,
    }))
}

/** The portion a dish starts on, so nothing is ever added without one. */
export function defaultPortionId(item: MenuItem | null | undefined): string | null {
  if (!item) return null
  return item.variants.find((variant) => variant.isDefault)?.id ?? item.variants[0]?.id ?? null
}
