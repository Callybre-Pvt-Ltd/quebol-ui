import type { TFunction } from 'i18next'

import { elapsed } from '@/components/tables/table-tile/helper'
import type { FloorTable } from '@/types/table'
import { tableNumberOf } from '@/utils/tables/status'

export type TableQuestion = 'release' | 'remove' | 'renew'

export function describeTable(table: FloorTable, t: TFunction<'tables'>): string {
  return [table.area, table.seats === null ? null : t('tile.seats', { count: table.seats })]
    .filter(Boolean)
    .join(' · ')
}

export function sessionText(table: FloorTable, now: number, t: TFunction<'tables'>): string {
  if (!table.session) return t('drawer.nobody')
  const { guestName, guestCount, since } = table.session
  return `${t('drawer.guests', { name: guestName, count: guestCount })} · ${elapsed(since, now)}`
}

export function historyLink(table: FloorTable): string {
  return `/dashboard?status=all&table=${encodeURIComponent(tableNumberOf(table))}`
}
