import { useTranslation } from 'react-i18next'

import { Muted, Name, Stack, StatGrid } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import { ColumnChart } from '@/components/global/column-chart'
import { DataTable } from '@/components/global/data-table'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { Skeleton } from '@/components/global/skeleton'
import { Stat } from '@/components/global/stat'
import type { AdminVenue } from '@/types/admin'
import { formatCompactMoney, formatCount } from '@/utils/admin/format'
import { formatDate, formatMoney } from '@/utils/format'

import { amount, useVenueUsage } from './helper'

/** What a restaurant has done since it joined, quiet months included. */
export function VenueUsage({ venue }: { venue: AdminVenue }) {
  const { t } = useTranslation('admin')
  const usage = useVenueUsage(venue.id)

  if (usage.query.isLoading) {
    return (
      <Stack>
        <Skeleton height="180px" />
        <Skeleton height="260px" />
      </Stack>
    )
  }
  if (!usage.history) return <LoadError onRetry={() => void usage.query.refetch()} />

  const { totals } = usage.history
  const money = (value: number) => formatMoney(value, venue.currency)
  return (
    <Stack>
      {usage.quiet > 1 && (
        <Notice tone="warning">{t('venue.usage.quiet', { count: usage.quiet })}</Notice>
      )}
      <Card title={t('venue.usage.lifetime')}>
        <StatGrid>
          <Stat
            label={t('venue.usage.sales')}
            value={money(amount(totals.revenue))}
            hint={t('venue.usage.perOrder', { value: money(amount(totals.averageOrderValue)) })}
          />
          <Stat
            label={t('venue.usage.orders')}
            value={formatCount(totals.orders)}
            hint={t('venue.usage.completed', { count: totals.completedOrders })}
          />
          <Stat
            label={t('venue.usage.months')}
            value={t('venue.usage.monthsOf', {
              used: totals.activeMonths,
              total: totals.monthsSinceJoined,
            })}
            hint={t('venue.usage.dormant', { count: totals.dormantMonths })}
          />
          <Stat
            label={t('venue.usage.last')}
            value={
              totals.daysSinceLastOrder === null
                ? t('never')
                : totals.daysSinceLastOrder === 0
                  ? t('venue.usage.today')
                  : t('venue.usage.daysAgo', { count: totals.daysSinceLastOrder })
            }
          />
          <Stat
            label={t('venue.usage.best')}
            value={totals.bestMonth ?? t('never')}
            hint={totals.bestMonth ? money(amount(totals.bestMonthRevenue)) : undefined}
          />
          <Stat
            label={t('venue.usage.served')}
            value={formatCount(totals.activeDays)}
            hint={
              totals.firstOrderAt
                ? t('venue.usage.first', { date: formatDate(totals.firstOrderAt) })
                : undefined
            }
          />
          <Stat
            label={t('venue.usage.rating')}
            value={totals.averageRating ?? t('venue.usage.noRating')}
            hint={t('venue.usage.reviews', { count: totals.reviews })}
          />
          <Stat label={t('venue.usage.offers')} value={formatCount(totals.offers)} />
        </StatGrid>
      </Card>
      {usage.points.length > 1 && (
        <Card title={t('venue.usage.chart')}>
          <ColumnChart
            label={t('venue.usage.chart')}
            valueLabel={t('venue.usage.sales')}
            points={usage.points}
            format={money}
            formatAxis={formatCompactMoney}
          />
        </Card>
      )}
      <Card title={t('venue.usage.months_title')} flush>
        <DataTable
          label={t('venue.usage.months_title')}
          rows={usage.newestFirst}
          rowKey={(month) => month.month}
          columns={[
            {
              key: 'month',
              header: t('venue.column.month'),
              primary: true,
              render: (month) => (
                <>
                  <Name>{month.label}</Name>
                  {!month.used && <Muted>{t('venue.usage.unused')}</Muted>}
                </>
              ),
            },
            {
              key: 'sales',
              header: t('venue.column.sales'),
              align: 'right',
              render: (month) => money(amount(month.revenue)),
            },
            {
              key: 'orders',
              header: t('venue.column.orders'),
              align: 'right',
              render: (month) => formatCount(month.orders),
            },
            {
              key: 'days',
              header: t('venue.column.days'),
              align: 'right',
              render: (month) => month.activeDays,
            },
            {
              key: 'scans',
              header: t('venue.column.scans'),
              align: 'right',
              render: (month) => formatCount(month.qrScans),
            },
            {
              key: 'views',
              header: t('venue.column.views'),
              align: 'right',
              render: (month) => formatCount(month.menuViews),
            },
            {
              key: 'reviews',
              header: t('venue.column.reviews'),
              align: 'right',
              render: (month) => formatCount(month.reviews),
            },
            {
              key: 'dishes',
              header: t('venue.column.dishesAdded'),
              align: 'right',
              render: (month) => formatCount(month.dishesAdded),
            },
          ]}
        />
      </Card>
    </Stack>
  )
}
