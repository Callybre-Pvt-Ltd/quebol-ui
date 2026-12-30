import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'

import type { ChartPoint } from '@/components/global/column-chart'
import { adminApi } from '@/lib/api/admin'
import { queryKeys } from '@/lib/query/keys'
import type { VenueMonthPoint } from '@/types/admin'

export function monthsRunningQuiet(months: VenueMonthPoint[]): number {
  const lastUsed = months.findLastIndex((month) => month.used)
  return months.length - 1 - lastUsed
}

/** Money in this answer arrives as text, because Decimal has no number on the wire. */
export function amount(value: number | string): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

export function useVenueUsage(venueId: string) {
  const query = useQuery({
    queryKey: queryKeys.adminVenueHistory(venueId),
    queryFn: () => adminApi.venueHistory(venueId),
  })
  const months = useMemo(() => query.data?.months ?? [], [query.data])
  const points = useMemo<ChartPoint[]>(
    () =>
      months.map((month) => ({
        key: month.month,
        label: month.label,
        tick: month.label.split(' ')[0],
        value: amount(month.revenue),
      })),
    [months],
  )
  return {
    query,
    history: query.data ?? null,
    points,
    newestFirst: useMemo(() => [...months].reverse(), [months]),
    quiet: monthsRunningQuiet(months),
  }
}
