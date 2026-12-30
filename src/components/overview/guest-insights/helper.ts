import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import type { BarListItem } from '@/components/global/bar-list'
import { analyticsApi } from '@/lib/api/analytics'
import { queryKeys } from '@/lib/query/keys'
import type { NamedCount } from '@/types/analytics'
import { share, wholeMoney } from '@/utils/overview/format'

const ROWS = 5

function rows(counts: ReadonlyArray<NamedCount>): BarListItem[] {
  return counts.slice(0, ROWS).map((row) => ({
    id: row.id ?? row.label,
    label: row.label,
    value: row.count,
    display: row.count.toLocaleString('en-IN'),
  }))
}

export function useGuestInsights(restaurantId: string, rangeDays: number, currency: string) {
  const { t } = useTranslation('overview')
  const query = useQuery({
    queryKey: queryKeys.analyticsSummary(restaurantId, rangeDays),
    queryFn: () => analyticsApi.summary(restaurantId, rangeDays),
  })
  const data = query.data
  /** Scans are recorded by number alone. */
  const tableLabel = (label: string) =>
    /^\d+$/.test(label) ? t('guests.tableLabel', { number: label }) : label
  const upsell = data?.upsellImpact

  return {
    t,
    query,
    empty: Boolean(data) && data!.qrScans === 0 && data!.menuViews === 0,
    figures: data
      ? [
          { key: 'scans', value: data.qrScans.toLocaleString('en-IN') },
          { key: 'ordered', value: share(data.ordersPlaced, data.qrScans) },
          ...(data.uniqueVisitors === null
            ? []
            : [{ key: 'unique', value: data.uniqueVisitors.toLocaleString('en-IN') }]),
          ...(data.repeatVisitors === null
            ? []
            : [{ key: 'returning', value: data.repeatVisitors.toLocaleString('en-IN') }]),
        ]
      : [],
    lists: data
      ? [
          { key: 'viewed', items: rows(data.topViewedItems) },
          { key: 'tables', items: rows(data.tableScans).map((row) => ({ ...row, label: tableLabel(String(row.label)) })) },
          { key: 'offers', items: rows(data.offerViews) },
        ].filter((list) => list.items.length > 0)
      : [],
    upsell:
      upsell && upsell.acceptedCount > 0
        ? t('guests.upsell', {
            count: upsell.acceptedCount,
            amount: wholeMoney(upsell.attributedRevenue, currency),
          })
        : null,
  }
}
