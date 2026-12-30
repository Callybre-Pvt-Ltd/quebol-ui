import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import type { BarListItem } from '@/components/global/bar-list'
import { analyticsApi } from '@/lib/api/analytics'
import { queryKeys } from '@/lib/query/keys'
import type { VenueOverview } from '@/types/overview'
import { wholeMoney } from '@/utils/overview/format'

const ROWS = 6
const SLOW_ROWS = 8

export function useDishInsights(
  restaurantId: string,
  rangeDays: number,
  data: VenueOverview | undefined,
  currency: string,
) {
  const { t } = useTranslation('overview')
  const dishes = useQuery({
    queryKey: queryKeys.dishPerformance(restaurantId, rangeDays),
    queryFn: () => analyticsApi.dishes(restaurantId, rangeDays),
  })

  const best: BarListItem[] = (data?.topItems ?? []).slice(0, ROWS).map((row) => ({
    id: row.id,
    label: row.label,
    value: row.units,
    display: t('dishes.sold', { count: row.units }),
    meta: wholeMoney(row.revenue, currency),
  }))
  const categories: BarListItem[] = (data?.categories ?? []).slice(0, ROWS).map((row) => ({
    id: row.id,
    label: row.label,
    value: row.revenue,
    display: wholeMoney(row.revenue, currency),
    meta: t('dishes.sold', { count: row.units }),
  }))

  return { t, dishes, best, categories, slow: (dishes.data?.slow ?? []).slice(0, SLOW_ROWS) }
}
