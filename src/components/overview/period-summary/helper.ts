import type { TFunction } from 'i18next'

import { percentChange } from '@/components/global/stat/helper'
import type { VenueOverview } from '@/types/overview'
import { wholeMoney } from '@/utils/overview/format'

export interface SummaryFigure {
  key: string
  value: string
  delta: number | null
  lowerIsBetter?: boolean
}

export function summaryFigures(
  data: VenueOverview | undefined,
  currency: string,
  t: TFunction<'overview'>,
): SummaryFigure[] {
  const now = data?.current
  const before = data?.previous
  const change = (pick: (totals: VenueOverview['current']) => number | null) => {
    const current = now ? pick(now) : null
    const previous = before ? pick(before) : null
    return current === null || previous === null ? null : percentChange(current, previous)
  }
  const stopped = (totals: VenueOverview['current']) => totals.cancelled + totals.rejected
  const prep = now?.averagePrepMinutes ?? null

  return [
    { key: 'revenue', value: wholeMoney(now?.revenue ?? 0, currency), delta: change((p) => p.revenue) },
    { key: 'orders', value: String(now?.orders ?? 0), delta: change((p) => p.orders) },
    {
      key: 'average',
      value: now?.completed ? wholeMoney(now.averageOrderValue, currency) : t('period.none'),
      delta: change((p) => p.averageOrderValue),
    },
    { key: 'completed', value: String(now?.completed ?? 0), delta: change((p) => p.completed) },
    { key: 'cancelled', value: String(now ? stopped(now) : 0), delta: change(stopped), lowerIsBetter: true },
    {
      key: 'prep',
      value: prep === null ? t('period.none') : t('period.minutes', { count: Math.round(prep) }),
      delta: change((p) => p.averagePrepMinutes),
      lowerIsBetter: true,
    },
  ]
}
