import type { OrderStatus } from '@/types/order'

export interface PeriodTotals {
  revenue: number
  orders: number
  completed: number
  cancelled: number
  rejected: number
  averageOrderValue: number
  averagePrepMinutes: number | null
}

export interface RankedRow {
  id: string
  label: string
  units: number
  revenue: number
}

export interface VenueOverview {
  rangeDays: number
  current: PeriodTotals
  previous: PeriodTotals
  live: {
    pending: number
    inKitchen: number
    ready: number
    served: number
    activeTables: number
    totalTables: number
    todayRevenue: number
    todayOrders: number
  }
  daily: { day: string; orders: number; revenue: number }[]
  hourly: { hour: number; orders: number }[]
  statusBreakdown: { status: OrderStatus; count: number }[]
  categories: RankedRow[]
  topItems: RankedRow[]
}

export interface VenueActivity {
  id: string
  kind: 'ORDER' | 'WAITER_CALL' | 'REVIEW'
  orderId: string | null
  orderNumber: number | null
  tableNumber: string | null
  status: string | null
  actorName: string | null
  rating: number | null
  at: string
}
