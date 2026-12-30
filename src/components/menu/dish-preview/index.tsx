import { FoodCard } from '@/components/customer/food-card'
import type { MenuItem } from '@/types/menu'

import { DISPLAY_ONLY, useDishPreview } from './helper'
import { Frame } from './styled'

export interface DishPreviewProps {
  item: MenuItem
  currency: string
  primaryColor: string
}

/** One dish exactly as a guest sees it. The guest's own card, so it can never drift. */
export function DishPreview({ item, currency, primaryColor }: DishPreviewProps) {
  const { brand, portionId } = useDishPreview(item, primaryColor)

  return (
    <Frame $brand={brand} inert>
      <FoodCard
        item={item}
        currency={currency}
        readOnly={false}
        portionId={portionId}
        {...DISPLAY_ONLY}
      />
    </Frame>
  )
}
