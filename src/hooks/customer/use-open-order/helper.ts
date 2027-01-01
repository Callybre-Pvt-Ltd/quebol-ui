import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'

import { useSocketConnected } from '@/hooks/global/use-live-socket/helper'
import { ordersApi } from '@/lib/api/orders'
import { publicApi } from '@/lib/api/public'
import { guestOrderStore } from '@/lib/customer/guest-order-store'
import { guestTokenStore } from '@/lib/customer/guest-token'
import { sessionStore } from '@/lib/customer/session-store'
import { fallbackPoll, freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { ACTIVE_ORDER_STATUSES } from '@/types/order'
import type { Order } from '@/types/order'

export function isOpenOrder(order: Order | null | undefined): order is Order {
  return Boolean(order && ACTIVE_ORDER_STATUSES.includes(order.status))
}

export function useOpenOrder(restaurantId: string) {
  const session = sessionStore.get(restaurantId)
  const storedId = guestOrderStore.get(restaurantId)
  const hasToken = Boolean(guestTokenStore.get(restaurantId))
  // Order events invalidate this key, so the timer is only a safety net for a
  // guest whose phone has dropped the live connection.
  const live = useSocketConnected()
  const openQuery = useQuery({
    queryKey: queryKeys.openOrder(session?.id ?? 'none'),
    queryFn: () => publicApi.getOpenOrder(),
    enabled: Boolean(session?.id && hasToken),
    staleTime: freshFor.live,
    refetchInterval: (query) =>
      fallbackPoll(live, isOpenOrder(query.state.data) ? 30_000 : freshFor.guest),
  })

  const fromSession = isOpenOrder(openQuery.data) ? openQuery.data : null
  const needStored =
    !fromSession && Boolean(storedId) && (!openQuery.isFetching || !session?.id)

  const storedQuery = useQuery({
    queryKey: queryKeys.order(storedId ?? 'none'),
    queryFn: () => ordersApi.get(storedId!),
    enabled: needStored && hasToken,
    staleTime: freshFor.live,
    refetchInterval: fallbackPoll(live, 30_000),
  })

  const fromStored = isOpenOrder(storedQuery.data) ? storedQuery.data : null
  const order = fromSession ?? fromStored

  useEffect(() => {
    if (order) guestOrderStore.set(restaurantId, order.id)
  }, [order, restaurantId])

  // Placed but not paid for. Not open — the kitchen has not heard of it — yet the
  // guest needs a way back to it.
  const unpaid =
    !order && storedQuery.data?.status === 'AWAITING_PAYMENT' ? storedQuery.data : null

  return {
    ...openQuery,
    isFetching: openQuery.isFetching || storedQuery.isFetching,
    order,
    unpaid,
    sessionId: session?.id ?? null,
  }
}
