import type { OrderType } from '@/types/order'

export interface CustomerSession {
  id: string
  restaurantId: string
  name: string
  contactNumber: string | null
  guestCount: number
  orderType: OrderType
  tableNumber: string | null
  roomNumber: string | null
  createdAt: string
  expiresAt: string
  closedAt?: string | null
}

export interface CreateCustomerSessionPayload {
  /** Off the printed QR. The only thing that authorises a check-in. */
  scanToken: string
  slug?: string
  restaurantId?: string
  name?: string | null
  contactNumber?: string | null
  guestCount?: number
  orderType?: OrderType
  roomNumber?: string | null
}

/** One basket line, priced by the server. */
export interface QuoteLine {
  menuItemId: string
  variantId: string | null
  quantity: number
  /** Zero when the line cannot be ordered: it is not part of the total. */
  unitPrice: number
  lineTotal: number
  available: boolean
  /** The error code placing this line would be refused with. */
  reason: string | null
  message: string | null
}

/** The bill for a basket. The only source of a total before an order exists. */
export interface Quote {
  subtotal: number
  discount: number
  serviceCharge: number
  serviceChargePercent: number
  tax: number
  taxPercent: number
  taxLabel: string
  total: number
  minOrderAmount: number
  meetsMinimum: boolean
  couponError: string | null
  couponErrorCode: string | null
  lines: QuoteLine[]
}
