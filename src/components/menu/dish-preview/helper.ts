import { useMemo } from 'react'

import type { MenuItem } from '@/types/menu'
import { portionOptions } from '@/components/customer/portion-picker/helper'
import { buildBrandPalette, guestPrimary } from '@/utils/theme/brand-palette'

const nothing = () => undefined

/** The guest card with every way of ordering switched off. */
export const DISPLAY_ONLY = {
  quantity: 0,
  onPortion: nothing,
  onAdd: nothing,
  onDecrement: nothing,
  onOpen: nothing,
}

export function useDishPreview(item: MenuItem, primaryColor: string) {
  const brand = useMemo(() => buildBrandPalette(guestPrimary(primaryColor)), [primaryColor])
  const portions = portionOptions(item)
  const first = item.variants.find((variant) => variant.isDefault)?.id ?? portions[0]?.id ?? null
  return { brand, portionId: first }
}
