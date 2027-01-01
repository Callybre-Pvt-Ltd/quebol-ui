import { useCallback, useEffect, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'
import type { Socket } from 'socket.io-client'

import { useLiveSocket } from '@/hooks/global/use-live-socket/helper'
import { tokenStore } from '@/lib/auth/token-store'
import { bindAlertSoundUnlock, playOrderChime } from '@/lib/notify/chime'
import { currentPushPermission, enableKitchenPush, syncKitchenPush } from '@/lib/notify/push'
import { queryKeys } from '@/lib/query/keys'
import { SOCKET_EVENTS } from '@/lib/socket/socket'
import type { OrderEvent } from '@/types/order'
import { iosNeedsHomeScreen } from '@/utils/pwa/platform'

export type AlertKind = 'order' | 'review' | 'waiter'

export interface KitchenAlert {
  id: string
  kind: AlertKind
  title: string
  body: string
  href: string
}

interface ReviewEvent {
  reviewId: string
  restaurantId: string
  rating: number
  orderId: string | null
}

interface WaiterEvent {
  id: string
  restaurantId: string
  tableNumber: string | null
  status: string
}

interface PushMessage {
  type?: string
  title?: string
  body?: string
  url?: string
  tag?: string
  orderId?: string
  reviewId?: string
  rating?: number
  orderNumber?: number
  tableNumber?: string | null
  roomNumber?: string | null
  total?: number
  itemsAdded?: boolean
}

/** Where orders are watched. Elsewhere the offer would sit on top of somebody's work. */
const SETUP_PAGES = new Set(['/dashboard', '/dashboard/home'])

const seen = new Map<string, number>()

function remember(id: string): boolean {
  const now = Date.now()
  const previous = seen.get(id)
  if (previous && now - previous < 8000) return false
  seen.set(id, now)
  return true
}

export function useKitchenAlerts(restaurantId: string | undefined) {
  const { t } = useTranslation(['dashboard', 'common', 'settings'])
  const queryClient = useQueryClient()
  const { pathname } = useLocation()
  const [alert, setAlert] = useState<KitchenAlert | null>(null)
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>('default')
  const [setupHidden, setSetupHidden] = useState(
    () => sessionStorage.getItem('quebol.alertSetup') === '1',
  )
  const [setupBusy, setSetupBusy] = useState(false)
  const [setupNote, setSetupNote] = useState('')
  const hideTimer = useRef<number>(0)

  const show = useCallback((next: KitchenAlert) => {
    if (!remember(next.id)) return
    window.clearTimeout(hideTimer.current)
    setAlert(next)
    void playOrderChime()
    hideTimer.current = window.setTimeout(() => setAlert(null), 7000)
  }, [])

  const hideSetup = useCallback(() => {
    sessionStorage.setItem('quebol.alertSetup', '1')
    setSetupHidden(true)
  }, [])

  const enableAlerts = useCallback(async () => {
    if (!restaurantId) return
    setSetupBusy(true)
    setSetupNote('')
    const result = await enableKitchenPush(restaurantId)
    setSetupBusy(false)
    if (result === 'granted') {
      setPermission('granted')
      hideSetup()
      return
    }
    setSetupNote(t(result === 'tabOnly' ? 'settings:alerts.tabOnly' : 'settings:alerts.denied'))
  }, [restaurantId, hideSetup, t])

  const dismiss = useCallback(() => {
    window.clearTimeout(hideTimer.current)
    setAlert(null)
  }, [])

  useEffect(() => {
    void currentPushPermission().then(setPermission)
    return bindAlertSoundUnlock()
  }, [])

  useEffect(() => {
    if (!restaurantId || permission !== 'granted') return
    void syncKitchenPush(restaurantId).catch(() => undefined)
  }, [restaurantId, permission])

  const bindLive = useCallback(
    (socket: Socket) => {
      const id = restaurantId
      if (!id) return () => undefined
      const applyAuth = () => {
        const token = tokenStore.getAccess()
        socket.auth = token ? { token } : {}
      }
      const join = () => {
        applyAuth()
        socket.emit(SOCKET_EVENTS.joinRestaurant, { restaurantId: id })
      }
      const onOrderCreated = (event: OrderEvent) => {
        void queryClient.invalidateQueries({ queryKey: ['orders', id] })
        void queryClient.invalidateQueries({ queryKey: queryKeys.activity(id) })
        void queryClient.invalidateQueries({ queryKey: queryKeys.tables(id) })
        const place = event.tableNumber || event.roomNumber
        show({
          id: `order:${event.orderId}:new`,
          kind: 'order',
          title: t('alerts.orderTitle', { number: event.orderNumber }),
          body: place
            ? t('alerts.orderBodyTable', { table: place, total: Math.round(event.total) })
            : t('alerts.orderBody', { total: Math.round(event.total) }),
          href: '/dashboard',
        })
      }
      const onOrderUpdated = (event: OrderEvent) => {
        void queryClient.invalidateQueries({ queryKey: ['orders', id] })
        // A status change is somebody on the team doing their job. Only more
        // food to cook is worth a sound.
        if (!event.itemsAdded) return
        const place = event.tableNumber || event.roomNumber
        const total = Math.round(event.total)
        show({
          id: `order:${event.orderId}:items:${event.updatedAt}`,
          kind: 'order',
          title: t('alerts.updatedTitle', { number: event.orderNumber }),
          body: place
            ? t('alerts.updatedBodyTable', { table: place, total })
            : t('alerts.updatedBody', { total }),
          href: '/dashboard',
        })
      }
      const onWaiter = (event: WaiterEvent) => {
        void queryClient.invalidateQueries({ queryKey: queryKeys.waiterCalls(id) })
        const table = event.tableNumber || t('orders.waiterNoTable')
        show({
          id: `waiter:${event.id}`,
          kind: 'waiter',
          title: t('alerts.waiterTitle', { table }),
          body: t('alerts.waiterBody'),
          href: '/dashboard',
        })
      }
      const onReview = (event: ReviewEvent) => {
        void queryClient.invalidateQueries({ queryKey: queryKeys.reviews(id, 1) })
        void queryClient.invalidateQueries({ queryKey: queryKeys.reviewSummary(id) })
        void queryClient.invalidateQueries({ queryKey: queryKeys.activity(id) })
        show({
          id: `review:${event.reviewId}`,
          kind: 'review',
          title: t('alerts.reviewTitle', { rating: event.rating }),
          body: t('alerts.reviewBody'),
          href: '/dashboard/ratings',
        })
      }
      // Switched off or removed by an owner mid-shift: the server has already
      // pulled this tab out of the venue room, so re-read what this person may
      // open and let the dashboard move them off a venue that is no longer theirs.
      const onAccessRevoked = () => {
        void queryClient.invalidateQueries({ queryKey: queryKeys.restaurants })
        void queryClient.invalidateQueries({ queryKey: queryKeys.me })
      }
      socket.io.on('reconnect_attempt', applyAuth)
      socket.on('connect', join)
      socket.on(SOCKET_EVENTS.accessRevoked, onAccessRevoked)
      socket.on(SOCKET_EVENTS.orderCreated, onOrderCreated)
      socket.on(SOCKET_EVENTS.orderUpdated, onOrderUpdated)
      socket.on(SOCKET_EVENTS.reviewCreated, onReview)
      socket.on(SOCKET_EVENTS.waiterCalled, onWaiter)
      if (socket.connected) join()
      return () => {
        socket.io.off('reconnect_attempt', applyAuth)
        socket.off('connect', join)
        socket.off(SOCKET_EVENTS.accessRevoked, onAccessRevoked)
        socket.off(SOCKET_EVENTS.orderCreated, onOrderCreated)
        socket.off(SOCKET_EVENTS.orderUpdated, onOrderUpdated)
        socket.off(SOCKET_EVENTS.reviewCreated, onReview)
        socket.off(SOCKET_EVENTS.waiterCalled, onWaiter)
      }
    },
    [restaurantId, queryClient, show, t],
  )

  useLiveSocket(Boolean(restaurantId), tokenStore.getAccess() ?? undefined, bindLive)

  /**
   * Push messages arrive through the service worker rather than the socket, so
   * they are wired separately and stay live even when the socket is down.
   */
  useEffect(() => {
    if (!restaurantId) return
    const onPushMessage = (event: MessageEvent<PushMessage>) => {
      const data = event.data
      if (
        !data ||
        (data.type !== 'order' &&
          data.type !== 'review' &&
          data.type !== 'waiter' &&
          data.type !== 'KITCHEN_PUSH')
      ) {
        return
      }
      const kind: AlertKind =
        data.type === 'review' || data.reviewId
          ? 'review'
          : data.type === 'waiter'
            ? 'waiter'
            : 'order'
      const id =
        data.tag ||
        (data.reviewId
          ? `review:${data.reviewId}`
          : data.type === 'waiter'
            ? `waiter:${data.tableNumber}`
            : `order:${data.orderId}`)
      if (!id) return
      show({
        id,
        kind,
        title:
          data.title ||
          t(
            kind === 'review'
              ? 'alerts.reviewFallback'
              : kind === 'waiter'
                ? 'alerts.waiterFallback'
                : 'alerts.orderFallback',
          ),
        body: data.body || (kind === 'waiter' ? t('alerts.waiterBody') : t('alerts.reviewBody')),
        href: data.url || (kind === 'review' ? '/dashboard/ratings' : '/dashboard'),
      })
    }
    navigator.serviceWorker?.addEventListener('message', onPushMessage)
    return () => {
      navigator.serviceWorker?.removeEventListener('message', onPushMessage)
    }
  }, [restaurantId, show, t])

  return {
    alert,
    dismiss,
    permission,
    showSetup:
      SETUP_PAGES.has(pathname) &&
      Boolean(restaurantId) &&
      permission === 'default' &&
      !setupHidden &&
      !iosNeedsHomeScreen(),
    setupBusy,
    setupNote,
    enableAlerts,
    hideSetup,
  }
}
