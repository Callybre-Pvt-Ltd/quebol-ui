/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import {
  buildLine,
  changeQuantity,
  loadCart,
  placeLine,
  quickLineId,
  refreshLines,
  saveCart,
  toOrderItems,
} from '@/lib/cart/lines'
import type { AddToCartInput, CartLine } from '@/lib/cart/lines'
import type { CreateOrderItemPayload } from '@/types/order'
import type { MenuItem } from '@/types/menu'

interface CartContextValue {
  lines: CartLine[]
  count: number
  /** Menu prices added up on this phone. Never shown as the bill. */
  subtotal: number
  orderItems: CreateOrderItemPayload[]
  orderNotes: string
  setOrderNotes: (notes: string) => void
  couponCode: string | null
  setCouponCode: (code: string | null) => void
  addItem: (item: MenuItem, input?: AddToCartInput) => void
  increment: (lineId: string) => void
  decrement: (lineId: string) => void
  decrementItem: (itemId: string, variantId?: string | null) => void
  /** Replaces what a line was made of, keeping its place in the list. */
  editLine: (lineId: string, item: MenuItem, input: AddToCartInput) => void
  removeLine: (lineId: string) => void
  restoreLine: (line: CartLine, index: number) => void
  syncMenu: (menu: Map<string, MenuItem>) => void
  quantityForItem: (itemId: string) => number
  quantityForVariant: (itemId: string, variantId: string | null) => number
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({
  restaurantId,
  children,
}: {
  restaurantId: string | undefined
  children: ReactNode
}) {
  const storageKey = restaurantId ? `aahaar.cart.${restaurantId}` : null
  const [saved] = useState(() => loadCart(storageKey))
  const [lines, setLines] = useState(saved.lines)
  const [orderNotes, setOrderNotes] = useState(saved.orderNotes)
  const [couponCode, setCouponCode] = useState(saved.couponCode)

  useEffect(() => {
    saveCart(storageKey, { lines, orderNotes, couponCode })
  }, [storageKey, lines, orderNotes, couponCode])

  const actions = useMemo(
    () => ({
      addItem: (item: MenuItem, input?: AddToCartInput) =>
        setLines((prev) => placeLine(prev, buildLine(item, input))),
      increment: (lineId: string) => setLines((prev) => changeQuantity(prev, lineId, 1)),
      decrement: (lineId: string) => setLines((prev) => changeQuantity(prev, lineId, -1)),
      // `variantId` picks the portion the card is showing, so Half and Full count
      // down independently.
      decrementItem: (itemId: string, variantId: string | null = null) =>
        setLines((prev) => changeQuantity(prev, quickLineId(prev, itemId, variantId), -1)),
      editLine: (lineId: string, item: MenuItem, input: AddToCartInput) =>
        setLines((prev) => {
          const index = prev.findIndex((l) => l.lineId === lineId)
          if (index < 0) return prev
          return placeLine(
            prev.filter((l) => l.lineId !== lineId),
            buildLine(item, input),
            index,
          )
        }),
      removeLine: (lineId: string) =>
        setLines((prev) => prev.filter((l) => l.lineId !== lineId)),
      restoreLine: (line: CartLine, index: number) =>
        setLines((prev) => placeLine(prev, line, index)),
      syncMenu: (menu: Map<string, MenuItem>) => setLines((prev) => refreshLines(prev, menu)),
      clear: () => {
        setLines([])
        setOrderNotes('')
        setCouponCode(null)
      },
    }),
    [],
  )

  const value = useMemo<CartContextValue>(() => {
    const countWhere = (test: (line: CartLine) => boolean) =>
      lines.reduce((sum, l) => (test(l) ? sum + l.quantity : sum), 0)
    return {
      ...actions,
      lines,
      orderItems: toOrderItems(lines),
      count: countWhere(() => true),
      subtotal: lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0),
      orderNotes,
      setOrderNotes,
      couponCode,
      setCouponCode,
      quantityForItem: (itemId) => countWhere((l) => l.item.id === itemId),
      quantityForVariant: (itemId, variantId) =>
        countWhere((l) => l.item.id === itemId && l.variantId === variantId),
    }
  }, [actions, lines, orderNotes, couponCode])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
