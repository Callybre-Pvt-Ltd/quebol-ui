import { useEffect } from 'react'
import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query'

import { useCustomerContext } from '@/hooks/customer/context'
import { useDebounced } from '@/hooks/global/use-debounced/helper'
import { ApiRequestError } from '@/lib/api/client'
import { publicApi } from '@/lib/api/public'
import { useCart } from '@/lib/cart/cart-context'
import { queryKeys } from '@/lib/query/keys'
import type { QuoteLine } from '@/types/customer'

const SETTLE_MS = 250
const FRESH_MS = 20_000

/**
 * The bill for what is in the basket, from the server.
 *
 * `settled` says the numbers describe the basket on screen. Until then the last
 * bill stays visible and is marked as updating, so nothing jumps.
 */
export function useQuote(slug: string, couponCode: string | null, pickupAt: string | null = null) {
  const { isParcel } = useCustomerContext()
  const { orderItems } = useCart()
  const queryClient = useQueryClient()
  const basket = JSON.stringify({
    items: orderItems,
    couponCode,
    ...(isParcel ? { orderType: 'PARCEL', pickupAt } : {}),
  })
  const asked = useDebounced(basket, SETTLE_MS)
  const filled = orderItems.length > 0

  const query = useQuery({
    queryKey: queryKeys.quote(slug, asked),
    queryFn: () => publicApi.quote(slug, JSON.parse(asked)),
    enabled: filled && asked === basket,
    placeholderData: keepPreviousData,
    staleTime: FRESH_MS,
    refetchInterval: FRESH_MS * 3,
    retry: (failures, error) =>
      failures < 2 && !(error instanceof ApiRequestError && error.status >= 400 && error.status < 500),
  })

  const settled = filled && asked === basket && Boolean(query.data) && !query.isPlaceholderData
  const quote = filled ? (query.data ?? null) : null
  const blockedCount = settled ? quote!.lines.filter((line) => !line.available).length : 0

  // The menu on this phone is behind if the server just turned a dish away.
  useEffect(() => {
    if (blockedCount > 0) {
      void queryClient.invalidateQueries({ queryKey: queryKeys.publicMenu(slug) })
    }
  }, [blockedCount, queryClient, slug])

  return {
    quote,
    settled,
    failed: filled && query.isError && !settled,
    error: query.error,
    retry: () => void query.refetch(),
    /** What the server said about the line at this position, once it has answered. */
    lineAt: (index: number): QuoteLine | null => (settled ? (quote!.lines[index] ?? null) : null),
    blockedCount,
  }
}

export type CartQuote = ReturnType<typeof useQuote>
