import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { BarListItem } from '@/components/global/bar-list'
import type { VenueOverview } from '@/types/overview'
import {
  compactMoney,
  compactNumber,
  dayLabel,
  groupByWeek,
  hourLabel,
  share,
  wholeMoney,
} from '@/utils/overview/format'

export type Measure = 'revenue' | 'orders'

const WEEKLY_FROM_DAYS = 60

export function useTrendCharts(data: VenueOverview, currency: string) {
  const { t } = useTranslation(['overview', 'common'])
  const [measure, setMeasure] = useState<Measure>('revenue')
  const weekly = data.rangeDays >= WEEKLY_FROM_DAYS

  const daily = useMemo(
    () =>
      (weekly ? groupByWeek(data.daily) : data.daily).map((point) => ({
        key: point.day,
        label: dayLabel(point.day),
        tick: dayLabel(point.day),
        value: point[measure],
      })),
    [data.daily, measure, weekly],
  )

  const hours = useMemo(() => {
    const active = data.hourly.filter((point) => point.orders > 0)
    if (active.length === 0) return []
    const first = Math.min(...active.map((point) => point.hour))
    const last = Math.max(...active.map((point) => point.hour))
    return data.hourly
      .filter((point) => point.hour >= first && point.hour <= last)
      .map((point) => ({
        key: String(point.hour),
        label: hourLabel(point.hour),
        tick: hourLabel(point.hour),
        value: point.orders,
      }))
  }, [data.hourly])

  const busiest = hours.reduce<(typeof hours)[number] | null>(
    (best, point) => (best === null || point.value > best.value ? point : best),
    null,
  )

  const totalOrders = data.statusBreakdown.reduce((sum, row) => sum + row.count, 0)
  const statuses: BarListItem[] = data.statusBreakdown
    .filter((row) => row.count > 0)
    .map((row) => ({
      id: row.status,
      label: t(`common:status.${row.status}`),
      value: row.count,
      display: row.count.toLocaleString('en-IN'),
      meta: share(row.count, totalOrders),
    }))

  const orders = (value: number) => t('trend.ordersValue', { count: value })

  return {
    t,
    measure,
    setMeasure,
    measureOptions: [
      { value: 'revenue' as const, label: t('trend.revenue') },
      { value: 'orders' as const, label: t('trend.orders') },
    ],
    // A single day has nothing to compare by day; the hours tell that story.
    showDaily: data.rangeDays > 1,
    weekly,
    daily,
    dailyFormat: measure === 'revenue' ? (value: number) => wholeMoney(value, currency) : orders,
    dailyAxis:
      measure === 'revenue' ? (value: number) => compactMoney(value, currency) : compactNumber,
    hours,
    hourFormat: orders,
    hourAxis: compactNumber,
    hourHint: busiest ? t('trend.hourlyBusiest', { hour: busiest.label }) : t('trend.hourlyHint'),
    statuses,
  }
}
