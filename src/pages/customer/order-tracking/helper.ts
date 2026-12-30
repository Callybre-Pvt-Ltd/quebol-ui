import { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import type { Socket } from 'socket.io-client'

import type { WaitGameId } from '@/components/customer/wait-games-row/helper'
import { useCustomerContext } from '@/hooks/customer/context'
import { useReorder } from '@/hooks/customer/use-reorder/helper'
import { useLiveSocket } from '@/hooks/global/use-live-socket/helper'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { ApiRequestError } from '@/lib/api/client'
import { ordersApi } from '@/lib/api/orders'
import { publicApi } from '@/lib/api/public'
import { reviewsApi } from '@/lib/api/reviews'
import { currentGuestToken } from '@/lib/customer/guest-token'
import { customerPath } from '@/lib/customer/paths'
import { clearTableState } from '@/lib/customer/table-state'
import { fallbackPoll, freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { SOCKET_EVENTS } from '@/lib/socket/socket'
import { ACTIVE_ORDER_STATUSES } from '@/types/order'
import type { Order, OrderEvent } from '@/types/order'
import { closingEntry, isDead, isLapsed, isOver } from '@/utils/customer/order-progress'
import { errorMessage } from '@/utils/error-message'

export function useOrderTracking() {
  const { orderId = '' } = useParams<{ orderId: string }>()
  const { restaurant, slug, tableNumber, roomNumber, canOrder, block } = useCustomerContext()
  const { features } = usePlatformStatus()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { reorder, ready: canReorder } = useReorder()

  const bindLive = useCallback(
    (socket: Socket) => {
      // The event is a nudge, not the news: the order is read again so its
      // history, bill and lines always arrive together.
      const refresh = (event?: OrderEvent) => {
        if (event && event.orderId !== orderId) return
        void queryClient.invalidateQueries({ queryKey: queryKeys.order(orderId), exact: true })
      }
      const join = () => {
        socket.emit(SOCKET_EVENTS.joinOrder, { orderId, guestToken: currentGuestToken() })
        refresh()
      }
      const events = [
        SOCKET_EVENTS.orderStatusUpdated,
        SOCKET_EVENTS.orderAccepted,
        SOCKET_EVENTS.orderRejected,
        SOCKET_EVENTS.orderUpdated,
      ]
      events.forEach((name) => socket.on(name, refresh))
      socket.on('connect', join)
      if (socket.connected) join()
      // The order watch outlives this page and shares the room, so it does the leaving.
      return () => {
        events.forEach((name) => socket.off(name, refresh))
        socket.off('connect', join)
      }
    },
    [orderId, queryClient],
  )

  const live = useLiveSocket(Boolean(orderId), undefined, bindLive)

  const query = useQuery({
    queryKey: queryKeys.order(orderId),
    queryFn: () => ordersApi.get(orderId),
    enabled: Boolean(orderId),
    staleTime: freshFor.live,
    refetchInterval: (state) => (isOver(state.state.data) ? false : fallbackPoll(live, 20_000)),
  })
  const order = query.data
  const completed = order?.status === 'COMPLETED'

  // A completed ticket frees the table. The check-in is kept while this page is
  // open, because leaving a review still has to prove whose order it was.
  useEffect(() => {
    if (!completed) return
    return () => {
      if (!window.location.pathname.includes('/track/')) clearTableState(restaurant.id)
    }
  }, [completed, restaurant.id])

  const review = useMutation({
    mutationFn: (values: { rating: number; comment: string; improvement: string }) =>
      reviewsApi.createPublic(slug, {
        rating: values.rating,
        comment: values.comment || undefined,
        improvement: values.improvement || undefined,
        orderId,
      }),
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.order(orderId), (current: Order | undefined) =>
        current ? { ...current, reviewed: true } : current,
      )
    },
  })

  const [receiptOpen, setReceiptOpen] = useState(false)
  const [game, setGame] = useState<WaitGameId | null>(null)
  const [leaving, setLeaving] = useState(false)
  const leave = useMutation({
    mutationFn: async () => {
      // Already closed or expired is as good as closed.
      await publicApi.closeSession().catch(() => undefined)
    },
    onSuccess: () => {
      clearTableState(restaurant.id)
      navigate(`/r/${slug}/menu`)
    },
  })

  const go = (path: string) => {
    if (completed) clearTableState(restaurant.id)
    navigate(customerPath(slug, path, completed ? null : tableNumber, completed ? null : roomNumber))
  }

  return {
    query,
    order,
    restaurant,
    live,
    // The order belongs to another check-in, or this one has ended.
    notFound:
      query.error instanceof ApiRequestError &&
      query.error.status >= 400 &&
      query.error.status < 500,
    over: isOver(order),
    lapsed: isLapsed(order),
    dead: order !== undefined && isDead(order.status),
    reason: (order && closingEntry(order)?.note?.trim()) || null,
    completed,
    waiting: order !== undefined && ['PENDING', 'ACCEPTED', 'PREPARING', 'PLACED', 'PACKING'].includes(order.status),
    canAddMore:
      order?.orderType !== 'PARCEL' && canOrder && block === null && Boolean(order && ACTIVE_ORDER_STATUSES.includes(order.status)),
    canReorder: canOrder && block === null && canReorder && !completed && !isLapsed(order),
    reorder,
    receiptOpen,
    openReceipt: () => setReceiptOpen(true),
    closeReceipt: () => setReceiptOpen(false),
    game,
    playGame: setGame,
    closeGame: () => setGame(null),
    leaving,
    askToLeave: () => setLeaving(true),
    stay: () => setLeaving(false),
    leave,
    goMenu: () => go('/menu'),
    goCart: () => go('/cart'),
    reviewsOn: features.guestReviews,
    submitReview: review.mutate,
    reviewSubmitted: review.isSuccess || Boolean(order?.reviewed),
    reviewLoading: review.isPending,
    reviewError: review.isError ? errorMessage(review.error) : '',
  }
}
