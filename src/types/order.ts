export const ORDER_STATUSES = [
  /** Placed to be paid online. The kitchen has not been told about it. */
  'AWAITING_PAYMENT',
  'PENDING',
  'ACCEPTED',
  'PREPARING',
  'READY',
  'SERVED',
  'COMPLETED',
  'REJECTED',
  'CANCELLED',
  /** Parcels only, from here on. */
  'PLACED',
  'PACKING',
  'READY_FOR_PICKUP',
  'PICKED_UP',
] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const ACTIVE_ORDER_STATUSES: OrderStatus[] = [
  'PENDING',
  'ACCEPTED',
  'PREPARING',
  'READY',
  'SERVED',
  'PLACED',
  'PACKING',
  'READY_FOR_PICKUP',
  'PICKED_UP',
]

export type OrderType = 'DINE_IN' | 'PARCEL'

export type PaymentMethod = 'COUNTER' | 'ONLINE'
export type OrderPaymentStatus = 'UNPAID' | 'PAID' | 'PARTIALLY_REFUNDED' | 'REFUNDED'

export interface OrderItem {
  id: string
  menuItemId: string | null
  nameSnapshot: string
  priceSnapshot: number
  quantity: number
  variantSnapshot: { id: string; name: string; priceDelta: number } | null
  addonSnapshot: { id: string; name: string; price: number }[] | null
  notes: string | null
  subtotal: number
}

export interface OrderStatusHistoryEntry {
  id: string
  oldStatus: OrderStatus | null
  newStatus: OrderStatus
  changedBy: string | null
  note: string | null
  createdAt: string
}

export interface OrderCustomer {
  name: string
  contactNumber: string | null
  guestCount: number
}

export interface Order {
  id: string
  restaurantId: string
  customerSessionId: string | null
  orderNumber: number
  orderType: OrderType
  /** Null on a parcel means as soon as it is ready. */
  pickupAt: string | null
  pickupNote: string | null
  readyAt: string | null
  pickedUpAt: string | null
  status: OrderStatus
  paymentMethod: PaymentMethod
  paymentStatus: OrderPaymentStatus
  subtotal: number
  discount: number
  serviceCharge: number
  /** Longest dish on the ticket, or the venue default. Null when neither is set. */
  prepMinutes: number | null
  tax: number
  total: number
  tableNumber: string | null
  roomNumber: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
  customer: OrderCustomer | null
  reviewed?: boolean
  items: OrderItem[]
  statusHistory: OrderStatusHistoryEntry[]
}

export interface CreateOrderItemPayload {
  menuItemId: string
  quantity: number
  variantId?: string | null
  addonIds?: string[]
  notes?: string | null
}

export interface CreateOrderPayload {
  restaurantId: string
  customerSessionId: string
  items: CreateOrderItemPayload[]
  notes?: string | null
  couponCode?: string | null
  paymentMethod?: PaymentMethod
  orderType?: OrderType
  parcel?: ParcelDetails
}

export interface ParcelDetails {
  pickupAt: string | null
  customerName: string | null
  customerPhone: string | null
  pickupNote: string | null
}

/** Realtime Socket.IO event payload (small — see realtime.md §6). */
export interface OrderEvent {
  orderId: string
  orderNumber: number
  status: OrderStatus
  restaurantId: string
  total: number
  tableNumber: string | null
  roomNumber: string | null
  updatedAt: string
  itemsAdded?: boolean
}

export interface OrderStageCounts {
  byStatus: Record<OrderStatus, number>
  new: number
  cooking: number
  ready: number
  closed: number
  all: number
}
