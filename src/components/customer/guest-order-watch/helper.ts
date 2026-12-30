import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Socket } from 'socket.io-client'

import type { CustomerOutlet } from '@/hooks/customer/context'
import { useOpenOrder } from '@/hooks/customer/use-open-order/helper'
import { useLiveSocket } from '@/hooks/global/use-live-socket/helper'
import { ordersApi } from '@/lib/api/orders'
import { useCart } from '@/lib/cart/cart-context'
import { guestOrderStore } from '@/lib/customer/guest-order-store'
import { guestTokenStore } from '@/lib/customer/guest-token'
import { customerPath } from '@/lib/customer/paths'
import { unpaidCartStore } from '@/lib/customer/unpaid-cart-store'
import { fallbackPoll, freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { SOCKET_EVENTS } from '@/lib/socket/socket'
import type { OrderEvent, OrderStatus } from '@/types/order'
import { closingEntry, isLapsed, isOver } from '@/utils/customer/order-progress'

const noticeKey = (restaurantId: string) => `quebol.order-notice.${restaurantId}`

interface OrderNotice {
  orderId: string
  status: OrderStatus
  /** The staff's own words, when they gave any. */
  reason: string
}

function trackOrderId(pathname: string): string | null {
  const match = pathname.match(/\/track\/([^/]+)/)
  return match?.[1] ?? null
}

function readNotice(restaurantId: string): OrderNotice | null {
  try {
    const raw = sessionStorage.getItem(noticeKey(restaurantId))
    return raw ? (JSON.parse(raw) as OrderNotice) : null
  } catch {
    return null
  }
}

function writeNotice(restaurantId: string, notice: OrderNotice | null) {
  try {
    if (notice) sessionStorage.setItem(noticeKey(restaurantId), JSON.stringify(notice))
    else sessionStorage.removeItem(noticeKey(restaurantId))
  } catch {
    // Blocked storage: the notice still shows until the page is reloaded.
  }
}

/** Follows the guest's order from every page, and says so when it is turned away. */
export function useGuestOrderWatch({ restaurant, slug, tableNumber, roomNumber }: CustomerOutlet) {
  const restaurantId = restaurant.id
  const navigate = useNavigate()
  const location = useLocation()
  const queryClient = useQueryClient()
  const { clear: clearCart } = useCart()
  const openOrder = useOpenOrder(restaurantId)
  const sessionId = openOrder.sessionId
  const trackedId = trackOrderId(location.pathname)
  const orderId = trackedId ?? openOrder.order?.id ?? guestOrderStore.get(restaurantId)
  const handled = useRef<string | null>(null)
  const hadOpen = useRef(false)
  const [seenEnding, setSeenEnding] = useState<string | null>(null)
  const [notice, setNotice] = useState(() => readNotice(restaurantId))

  const dismiss = useCallback(() => {
    writeNotice(restaurantId, null)
    setNotice(null)
  }, [restaurantId])

  const bindLive = useCallback(
    (socket: Socket) => {
      const refresh = () => {
        if (!orderId) return
        void queryClient.invalidateQueries({ queryKey: queryKeys.order(orderId) })
        if (sessionId) {
          void queryClient.invalidateQueries({ queryKey: queryKeys.openOrder(sessionId) })
        }
      }
      const onEvent = (event: OrderEvent) => {
        if (event.orderId === orderId) refresh()
      }
      const join = () => {
        if (!orderId) return
        const guestToken = guestTokenStore.get(restaurantId)
        socket.emit(SOCKET_EVENTS.joinOrder, { orderId, guestToken })
      }
      // Whatever happened while the phone was offline was never sent to it.
      const onConnect = () => {
        join()
        refresh()
      }
      socket.on(SOCKET_EVENTS.orderRejected, onEvent)
      socket.on(SOCKET_EVENTS.orderStatusUpdated, onEvent)
      socket.on(SOCKET_EVENTS.orderUpdated, onEvent)
      socket.on('connect', onConnect)
      if (socket.connected) join()
      return () => {
        if (orderId) socket.emit('leave_order', { orderId })
        socket.off(SOCKET_EVENTS.orderRejected, onEvent)
        socket.off(SOCKET_EVENTS.orderStatusUpdated, onEvent)
        socket.off(SOCKET_EVENTS.orderUpdated, onEvent)
        socket.off('connect', onConnect)
      }
    },
    [orderId, queryClient, restaurantId, sessionId],
  )

  const live = useLiveSocket(Boolean(orderId), undefined, bindLive)

  const query = useQuery({
    queryKey: queryKeys.order(orderId ?? 'none'),
    queryFn: () => ordersApi.get(orderId!),
    enabled: Boolean(orderId && guestTokenStore.get(restaurantId)),
    staleTime: freshFor.live,
    refetchInterval: (state) =>
      isOver(state.state.data) ? false : fallbackPoll(live, 15_000),
  })

  const order = query.data
  const ending = order ? closingEntry(order) : undefined
  // The tracking page says it in full; a notice over it would only cover that.
  const turnedAway = useMemo<OrderNotice | null>(
    () =>
      order && ending && !isLapsed(order) && trackedId !== order.id
        ? { orderId: order.id, status: order.status, reason: ending.note?.trim() ?? '' }
        : null,
    [ending, order, trackedId],
  )
  if (ending && ending.id !== seenEnding) {
    setSeenEnding(ending.id)
    if (turnedAway) setNotice(turnedAway)
  }

  // What the guest has started choosing since stays in the cart: it was never
  // part of the order that was turned away.
  useEffect(() => {
    if (!order || !ending || handled.current === ending.id) return
    handled.current = ending.id
    if (turnedAway) writeNotice(restaurantId, turnedAway)
    guestOrderStore.clear(restaurantId)
    if (isLapsed(order) || !sessionId) return
    queryClient.setQueryData(queryKeys.openOrder(sessionId), null)
    void queryClient.invalidateQueries({ queryKey: queryKeys.openOrder(sessionId) })
  }, [ending, order, queryClient, restaurantId, sessionId, turnedAway])

  // Paid for: what was in the cart is now on its way to the table.
  useEffect(() => {
    if (!order || order.paymentStatus === 'UNPAID') return
    if (unpaidCartStore.get(restaurantId) !== order.id) return
    unpaidCartStore.clear(restaurantId)
    clearCart()
  }, [clearCart, order, restaurantId])

  useEffect(() => {
    if (openOrder.order) {
      hadOpen.current = true
      return
    }
    if (!hadOpen.current || !orderId || openOrder.isFetching) return
    // Reset immediately so this runs once per open -> closed transition instead
    // of re-firing every time invalidating queryKeys.order flips isFetching.
    hadOpen.current = false
    void queryClient.invalidateQueries({ queryKey: queryKeys.order(orderId) })
  }, [openOrder.order, openOrder.isFetching, orderId, queryClient])

  return {
    notice: notice?.orderId === trackedId ? null : notice,
    dismiss,
    open: () => {
      if (!notice) return
      dismiss()
      navigate(customerPath(slug, `/track/${notice.orderId}`, tableNumber, roomNumber))
    },
  }
}
