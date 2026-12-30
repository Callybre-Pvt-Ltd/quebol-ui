import type { TFunction } from 'i18next'

import type { VenueOverview } from '@/types/overview'
import { wholeMoney } from '@/utils/overview/format'

export interface LiveCell {
  key: string
  to: string
  value: string
  alert?: boolean
}

export function liveCells(live: VenueOverview['live'], currency: string, t: TFunction<'overview'>): LiveCell[] {
  return [
    { key: 'todayRevenue', to: '/dashboard?status=COMPLETED', value: wholeMoney(live.todayRevenue, currency) },
    { key: 'todayOrders', to: '/dashboard?status=all', value: String(live.todayOrders) },
    { key: 'pending', to: '/dashboard?status=PENDING', value: String(live.pending), alert: live.pending > 0 },
    { key: 'inKitchen', to: '/dashboard?status=PREPARING', value: String(live.inKitchen) },
    { key: 'ready', to: '/dashboard?status=READY', value: String(live.ready) },
    {
      key: 'tables',
      to: '/dashboard/tables',
      value: t('live.tablesValue', { active: live.activeTables, total: live.totalTables }),
    },
  ]
}
