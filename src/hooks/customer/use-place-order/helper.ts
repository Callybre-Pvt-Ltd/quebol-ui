import { useRef, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { useCustomerContext } from '@/hooks/customer/context'
import { ApiRequestError } from '@/lib/api/client'
import { ordersApi } from '@/lib/api/orders'
import { publicApi } from '@/lib/api/public'
import { useCart } from '@/lib/cart/cart-context'
import { guestOrderStore } from '@/lib/customer/guest-order-store'
import { guestTokenStore, setActiveGuestVenue } from '@/lib/customer/guest-token'
import { dishesOn, orderAttemptStore } from '@/lib/customer/order-attempt-store'
import type { OrderAttempt } from '@/lib/customer/order-attempt-store'
import { customerPath } from '@/lib/customer/paths'
import { sessionStore } from '@/lib/customer/session-store'
import { ensureTableSession, SCAN_REQUIRED } from '@/lib/customer/table-session'
import { unpaidCartStore } from '@/lib/customer/unpaid-cart-store'
import { queryKeys } from '@/lib/query/keys'
import type { Order, ParcelDetails, PaymentMethod } from '@/types/order'

/** The server no longer recognises this check-in. The way back is always the same scan. */
const SESSION_CODES = new Set([
  'SESSION_EXPIRED',
  'INVALID_SESSION',
  'SESSION_INVALID',
  'SESSION_CLOSED',
  SCAN_REQUIRED,
])

/** The venue closed its door while the guest was choosing. */
const CLOSED_CODES = new Set(['PARCEL_DISABLED', 'PARCEL_PAUSED', 'ORDERING_PAUSED', 'VENUE_CLOSED', 'MAINTENANCE_MODE'])

export function isSessionError(error: unknown): boolean {
  if (error instanceof ApiRequestError) return SESSION_CODES.has(error.code)
  return error instanceof Error && error.message === SCAN_REQUIRED
}

/** Whether the server definitely said no. Anything else may have reached the kitchen. */
function isRefusal(error: unknown): boolean {
  return error instanceof ApiRequestError && error.status >= 400 && error.status < 500
}

interface PlaceOrderInput {
  couponCode: string | null
  paymentMethod: PaymentMethod
  openOrder: Order | null
  parcel: ParcelDetails | null
}

export function usePlaceOrder({ couponCode, paymentMethod, openOrder, parcel }: PlaceOrderInput) {
  const { restaurant, slug, tableNumber, roomNumber } = useCustomerContext()
  const restaurantId = restaurant.id
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const cart = useCart()
  const sending = useRef(false)
  const attempt = useRef<OrderAttempt | null>(orderAttemptStore.get(restaurantId))
  const [landedOrder, setLandedOrder] = useState<Order | null>(null)

  const forgetAttempt = () => {
    attempt.current = null
    orderAttemptStore.clear(restaurantId)
  }

  const resolveSession = async () => {
    const current = sessionStore.get(restaurantId)
    const here =
      (parcel !== null && current?.orderType === 'PARCEL') ||
      (roomNumber && current?.roomNumber === roomNumber) ||
      (tableNumber && current?.tableNumber === tableNumber)
    if (current && here && guestTokenStore.get(restaurantId)) {
      setActiveGuestVenue(restaurantId)
      return current
    }
    return ensureTableSession(restaurantId, slug, tableNumber, roomNumber)
  }

  /** Resolves to null when an earlier, unanswered try turns out to have arrived. */
  const send = async (): Promise<Order | null> => {
    const body = {
      items: cart.orderItems,
      notes: cart.orderNotes.trim() || null,
      couponCode,
      paymentMethod,
      ...(parcel ? { orderType: 'PARCEL' as const, parcel } : {}),
    }
    const signature = JSON.stringify(body)
    const session = await resolveSession()

    // The basket changed since a try nobody answered, so its key no longer fits.
    // Find out what became of that one first, or its dishes would be sent twice.
    const earlier = attempt.current
    if (earlier && earlier.signature !== signature) {
      const open = await publicApi.getOpenOrder()
      forgetAttempt()
      if (open && dishesOn(open) > earlier.dishesBefore) {
        queryClient.setQueryData(queryKeys.openOrder(session.id), open)
        setLandedOrder(open)
        return null
      }
    }

    if (!attempt.current) {
      attempt.current = {
        key: crypto.randomUUID(),
        signature,
        dishesBefore: dishesOn(openOrder),
      }
      orderAttemptStore.set(restaurantId, attempt.current)
    }
    return ordersApi.create(
      { restaurantId, customerSessionId: session.id, ...body },
      attempt.current.key,
    )
  }

  const mutation = useMutation({
    mutationFn: async () => {
      try {
        return await send()
      } catch (error) {
        if (!isSessionError(error)) throw error
        sessionStore.clear(restaurantId)
        guestTokenStore.clear(restaurantId)
        return await send()
      }
    },
    onSuccess: (order) => {
      if (!order) return
      forgetAttempt()
      // An online order keeps its cart until it is paid, so a payment that fails
      // does not mean choosing every dish again.
      if (order.status === 'AWAITING_PAYMENT') {
        unpaidCartStore.set(restaurantId, order.id)
      } else {
        cart.clear()
        unpaidCartStore.clear(restaurantId)
      }
      guestOrderStore.set(restaurantId, order.id)
      queryClient.setQueryData(queryKeys.order(order.id), order)
      if (order.customerSessionId) {
        const openKey = queryKeys.openOrder(order.customerSessionId)
        queryClient.setQueryData(openKey, order)
        void queryClient.invalidateQueries({ queryKey: openKey })
      }
      navigate(customerPath(slug, `/track/${order.id}`, tableNumber, roomNumber), {
        replace: true,
      })
    },
    onError: (error) => {
      if (isRefusal(error)) forgetAttempt()
      if (error instanceof ApiRequestError && CLOSED_CODES.has(error.code)) {
        void queryClient.invalidateQueries({ queryKey: queryKeys.publicRestaurant(slug) })
        void queryClient.invalidateQueries({ queryKey: queryKeys.platformStatus })
      }
      // The bill on screen may be what was refused: a dish sold out in between.
      void queryClient.invalidateQueries({ queryKey: ['public', 'quote', slug] })
      void queryClient.invalidateQueries({ queryKey: ['public', 'pickup', slug] })
      if (!isSessionError(error)) return
      sessionStore.clear(restaurantId)
      guestTokenStore.clear(restaurantId)
      navigate(customerPath(slug, '/menu', tableNumber, roomNumber), { replace: true })
    },
    onSettled: () => {
      sending.current = false
    },
  })

  return {
    place: () => {
      // A second tap lands before React has disabled the button.
      if (sending.current) return
      sending.current = true
      setLandedOrder(null)
      mutation.mutate()
    },
    placing: mutation.isPending,
    error: mutation.error,
    /** Set when an earlier try went through after all. */
    landedOrder,
  }
}
