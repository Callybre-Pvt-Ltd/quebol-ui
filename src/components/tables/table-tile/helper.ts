import type { TFunction } from 'i18next'

import type { FloorTable } from '@/types/table'

/** "12 min" or "1 h 5 min". */
export function elapsed(since: string, now: number): string {
  const minutes = Math.max(0, Math.floor((now - new Date(since).getTime()) / 60_000))
  if (minutes < 60) return `${minutes} min`
  const rest = minutes % 60
  return rest === 0 ? `${Math.floor(minutes / 60)} h` : `${Math.floor(minutes / 60)} h ${rest} min`
}

export function footText(table: FloorTable, t: TFunction<'tables'>): string {
  if (table.activeOrders.length > 0) return t('tile.orders', { count: table.activeOrders.length })
  return table.ordersToday > 0 ? t('tile.today', { count: table.ordersToday }) : t('tile.noneToday')
}
