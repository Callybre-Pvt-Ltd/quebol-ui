import type { OrderItem } from '@/types/order'

export function itemOptions(item: OrderItem): string {
  return [item.variantSnapshot?.name, ...(item.addonSnapshot ?? []).map((addon) => addon.name)]
    .filter(Boolean)
    .join(', ')
}
