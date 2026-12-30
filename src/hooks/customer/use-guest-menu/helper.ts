import { useEffect, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'

import { publicApi } from '@/lib/api/public'
import { useCart } from '@/lib/cart/cart-context'
import { queryKeys } from '@/lib/query/keys'
import type { MenuItem } from '@/types/menu'

/** Dishes sell out during service, so a guest's copy is not trusted for long. */
const MENU_FRESH_MS = 60_000

/** The menu, with the basket kept in step with its latest names and prices. */
export function useGuestMenu(slug: string) {
  const { syncMenu } = useCart()
  const query = useQuery({
    queryKey: queryKeys.publicMenu(slug),
    queryFn: () => publicApi.getMenu(slug),
    enabled: Boolean(slug),
    staleTime: MENU_FRESH_MS,
    refetchInterval: MENU_FRESH_MS * 2,
  })

  const itemsById = useMemo(() => {
    const map = new Map<string, MenuItem>()
    for (const group of query.data?.categories ?? []) {
      for (const item of group.items) map.set(item.id, item)
    }
    return map
  }, [query.data])

  useEffect(() => {
    if (itemsById.size > 0) syncMenu(itemsById)
  }, [itemsById, syncMenu])

  return { query, itemsById }
}
