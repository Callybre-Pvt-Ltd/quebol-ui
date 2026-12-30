import type { TFunction } from 'i18next'

import type { OrderingBlock } from '@/utils/customer/ordering-block'
import { formatTime } from '@/utils/format'

/** "at 6:30 pm" today, "on 3 Jan, 11:00 am" later than that. */
export function reopensAt(until: string): string {
  const date = new Date(until)
  const time = formatTime(until)
  if (date.toDateString() === new Date().toDateString()) return time
  return `${date.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })}, ${time}`
}

export function blockHint(t: TFunction<'guest'>, block: OrderingBlock): string {
  const own =
    block.note ??
    t(block.reason === 'MAINTENANCE' ? 'blocked.maintenanceHint' : 'blocked.pausedHint')
  return block.until ? `${own} ${t('blocked.until', { when: reopensAt(block.until) })}` : own
}
