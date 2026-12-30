import { useQueries } from '@tanstack/react-query'

import { publicApi } from '@/lib/api/public'
import { useCart } from '@/lib/cart/cart-context'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { MenuItem } from '@/types/menu'
import { isOrderable } from '@/utils/customer/dish'

const MAX_SUGGESTIONS = 3

/**
 * Suggestions for what is already in the cart, minus anything the diner has
 * added or the kitchen cannot serve now. Owner-configured pairings only: nothing
 * is inferred, so a suggestion is always something the kitchen wants to sell
 * together.
 */
export function useCartUpsells(slug: string, itemsById: Map<string, MenuItem>): MenuItem[] {
  const { lines } = useCart()
  const inCart = new Set(lines.map((line) => line.item.id))
  const queries = useQueries({
    queries: [...inCart].map((menuItemId) => ({
      queryKey: queryKeys.publicUpsells(slug, menuItemId),
      queryFn: () => publicApi.getUpsells(slug, menuItemId),
      enabled: Boolean(slug),
      staleTime: freshFor.slow,
    })),
  })

  const ids = new Set(
    queries.flatMap((query) => query.data?.suggestions.map((entry) => entry.menuItemId) ?? []),
  )
  return [...ids]
    .filter((id) => !inCart.has(id))
    .map((id) => itemsById.get(id))
    .filter((item): item is MenuItem => item !== undefined && isOrderable(item))
    .slice(0, MAX_SUGGESTIONS)
}
