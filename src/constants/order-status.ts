import { Ban, Bell, Check, CheckCheck, Clock, CreditCard, Flame, Handshake, Package, ShoppingBag, Utensils, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { Tone } from '@/styles/theme'
import type { OrderStatus } from '@/types/order'

export interface StatusVisual {
  tone: Tone
  icon: LucideIcon
}

/** The hue says how much attention a ticket wants. The icon and the word say which stage it is in. */
export const ORDER_STATUS_VISUAL: Record<OrderStatus, StatusVisual> = {
  AWAITING_PAYMENT: { tone: 'neutral', icon: CreditCard },
  PENDING: { tone: 'ink', icon: Clock },
  ACCEPTED: { tone: 'info', icon: Check },
  PREPARING: { tone: 'warning', icon: Flame },
  READY: { tone: 'success', icon: Bell },
  SERVED: { tone: 'neutral', icon: Utensils },
  COMPLETED: { tone: 'neutral', icon: CheckCheck },
  REJECTED: { tone: 'danger', icon: X },
  CANCELLED: { tone: 'danger', icon: Ban },
  PLACED: { tone: 'ink', icon: Clock },
  PACKING: { tone: 'warning', icon: Package },
  READY_FOR_PICKUP: { tone: 'success', icon: ShoppingBag },
  PICKED_UP: { tone: 'neutral', icon: Handshake },
}
