import type { OrderStatus } from '@/types/order'

export type TableStatus = 'FREE' | 'SEATED' | 'ORDERING' | 'ATTENTION'

export interface TableOrder {
  id: string
  orderNumber: number
  status: OrderStatus
  total: number
  createdAt: string
}

export interface FloorTable {
  id: string
  label: string
  tableNumber: string | null
  roomNumber: string | null
  kind: 'TABLE' | 'ROOM'
  seats: number | null
  area: string | null
  status: TableStatus
  session: { guestName: string; guestCount: number; since: string } | null
  activeOrders: TableOrder[]
  openTotal: number
  ordersToday: number
  waiterCalled: boolean
}
