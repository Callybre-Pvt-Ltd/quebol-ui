import { useCallback, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import type { Socket } from 'socket.io-client'

import { useLiveSocket } from '@/hooks/global/use-live-socket/helper'
import { applyEvent } from '@/hooks/orders/order-cache/helper'
import { tokenStore } from '@/lib/auth/token-store'
import { queryKeys } from '@/lib/query/keys'
import { SOCKET_EVENTS } from '@/lib/socket/socket'
import type { OrderEvent } from '@/types/order'

/** Keeps every order list for a venue current, and says which tickets just changed. */
export function useOrderLive(restaurantId: string) {
  const queryClient = useQueryClient()
  const [freshIds, setFreshIds] = useState<Set<string>>(new Set())

  const bindLive = useCallback(
    (socket: Socket) => {
      const timers: number[] = []
      const refresh = () => {
        void queryClient.invalidateQueries({ queryKey: ['orders', restaurantId] })
        void queryClient.invalidateQueries({ queryKey: queryKeys.waiterCalls(restaurantId) })
        void queryClient.invalidateQueries({ queryKey: queryKeys.tables(restaurantId) })
        void queryClient.invalidateQueries({ queryKey: queryKeys.activity(restaurantId) })
      }
      const applyAuth = () => {
        const token = tokenStore.getAccess()
        socket.auth = token ? { token } : {}
      }
      const join = () => {
        applyAuth()
        socket.emit(SOCKET_EVENTS.joinRestaurant, { restaurantId }, (ack?: { ok?: boolean }) => {
          if (ack && ack.ok === false) applyAuth()
        })
        // Anything that happened while this tab was cut off was never sent to it.
        refresh()
      }
      const flash = (orderId: string) => {
        setFreshIds((prev) => new Set(prev).add(orderId))
        timers.push(
          window.setTimeout(() => {
            setFreshIds((prev) => {
              const next = new Set(prev)
              next.delete(orderId)
              return next
            })
          }, 2400),
        )
      }
      const onCreated = (event: OrderEvent) => {
        flash(event.orderId)
        refresh()
      }
      const onUpdated = (event: OrderEvent) => {
        applyEvent(queryClient, restaurantId, event)
        refresh()
        if (event.itemsAdded) flash(event.orderId)
      }
      socket.io.on('reconnect_attempt', applyAuth)
      socket.on('connect', join)
      socket.on(SOCKET_EVENTS.orderCreated, onCreated)
      socket.on(SOCKET_EVENTS.orderUpdated, onUpdated)
      socket.on(SOCKET_EVENTS.orderStatusUpdated, onUpdated)
      socket.on(SOCKET_EVENTS.orderAccepted, onUpdated)
      socket.on(SOCKET_EVENTS.orderRejected, onUpdated)
      socket.on(SOCKET_EVENTS.waiterCalled, refresh)
      socket.on(SOCKET_EVENTS.waiterAcked, refresh)
      if (socket.connected) join()
      return () => {
        timers.forEach((id) => window.clearTimeout(id))
        socket.io.off('reconnect_attempt', applyAuth)
        socket.off('connect', join)
        socket.off(SOCKET_EVENTS.orderCreated, onCreated)
        socket.off(SOCKET_EVENTS.orderUpdated, onUpdated)
        socket.off(SOCKET_EVENTS.orderStatusUpdated, onUpdated)
        socket.off(SOCKET_EVENTS.orderAccepted, onUpdated)
        socket.off(SOCKET_EVENTS.orderRejected, onUpdated)
        socket.off(SOCKET_EVENTS.waiterCalled, refresh)
        socket.off(SOCKET_EVENTS.waiterAcked, refresh)
      }
    },
    [restaurantId, queryClient],
  )

  const live = useLiveSocket(Boolean(restaurantId), tokenStore.getAccess() ?? undefined, bindLive)
  return { live, freshIds }
}
