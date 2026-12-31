import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { applyOrder } from '@/hooks/orders/order-cache/helper'
import { ordersApi } from '@/lib/api/orders'
import { queueOrderStatus } from '@/lib/offline/actions'
import { connection } from '@/lib/offline/connection'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import type { Order, OrderStatus } from '@/types/order'
import { errorMessage } from '@/utils/error-message'

export type StopKind = 'reject' | 'cancel'

/** Everything that moves a ticket, in one place, for the board, the list and the drawer. */
export function useOrderActions(restaurantId: string) {
  const { t } = useTranslation(['orders', 'common'])
  const queryClient = useQueryClient()
  const [busyIds, setBusyIds] = useState<ReadonlySet<string>>(new Set())
  const [stopping, setStopping] = useState<{ order: Order; kind: StopKind } | null>(null)
  const [reason, setReason] = useState('')

  const setBusy = (orderId: string, busy: boolean) =>
    setBusyIds((current) => {
      const next = new Set(current)
      if (busy) next.add(orderId)
      else next.delete(orderId)
      return next
    })

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: ['orders', restaurantId] })
    void queryClient.invalidateQueries({ queryKey: queryKeys.tables(restaurantId) })
    void queryClient.invalidateQueries({ queryKey: queryKeys.activity(restaurantId) })
  }

  const onFailure = (error: unknown, orderId: string) => {
    toast.error(errorMessage(error, t('actionFailed')))
    // Most often another person got there first, so show what is true now.
    void queryClient.invalidateQueries({ queryKey: queryKeys.order(orderId) })
    refresh()
  }

  const move = useMutation<Order | null, unknown, { order: Order; target: OrderStatus }>({
    mutationFn: async ({ order, target }) => {
      // The target is an end state, so sending it later still lands the same result.
      if (!connection.online) {
        await queueOrderStatus(order.id, target, t('queued', { number: order.orderNumber }))
        return null
      }
      return ordersApi.advance(order.id, target)
    },
    onMutate: ({ order, target }) => {
      setBusy(order.id, true)
      if (connection.online) applyOrder(queryClient, restaurantId, { ...order, status: target })
    },
    onSuccess: (order, { order: before }) => {
      if (order) applyOrder(queryClient, restaurantId, order)
      else toast.info(t('queued', { number: before.orderNumber }))
      refresh()
    },
    onError: (error, { order }) => {
      applyOrder(queryClient, restaurantId, order)
      onFailure(error, order.id)
    },
    onSettled: (_data, _error, { order }) => setBusy(order.id, false),
  })

  const stop = useMutation<Order, unknown, { order: Order; kind: StopKind; note: string }>({
    mutationFn: ({ order, kind, note }) =>
      kind === 'reject'
        ? ordersApi.reject(order.id, note || undefined)
        : ordersApi.updateStatus(order.id, 'CANCELLED', note || undefined),
    onMutate: ({ order }) => setBusy(order.id, true),
    onSuccess: (order) => {
      applyOrder(queryClient, restaurantId, order)
      setStopping(null)
      refresh()
    },
    onSettled: (_data, _error, { order }) => setBusy(order.id, false),
  })

  return {
    busyIds,
    advance: (order: Order, target: OrderStatus) => move.mutate({ order, target }),
    stopping,
    reason,
    setReason,
    askStop: (order: Order, kind: StopKind) => {
      stop.reset()
      setReason('')
      setStopping({ order, kind })
    },
    closeStop: () => {
      if (!stop.isPending) setStopping(null)
    },
    confirmStop: () => {
      if (stopping) stop.mutate({ ...stopping, note: reason.trim() })
    },
    stopBusy: stop.isPending,
    stopError: stop.isError ? errorMessage(stop.error, t('actionFailed')) : '',
  }
}

export type OrderActions = ReturnType<typeof useOrderActions>
