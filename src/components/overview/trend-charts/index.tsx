import { Card } from '@/components/global/card'
import { ColumnChart } from '@/components/global/column-chart'
import { DonutChart } from '@/components/global/donut-chart'
import type { DonutSlice } from '@/components/global/donut-chart'
import { Segmented } from '@/components/global/segmented'
import type { VenueOverview } from '@/types/overview'

import { useTrendCharts } from './helper'
import { Pair } from './styled'

const STATUS_COLORS: Record<string, string> = {
  COMPLETED: '#3FAE6A',
  SERVED: '#2E9D5B',
  PICKED_UP: '#3FAE6A',
  READY: '#FF9F1C',
  READY_FOR_PICKUP: '#FF9F1C',
  PREPARING: '#3B82F6',
  PACKING: '#3B82F6',
  ACCEPTED: '#6366F1',
  PENDING: '#0F1730',
  PLACED: '#0F1730',
  AWAITING_PAYMENT: '#6E7690',
  CANCELLED: '#D9441A',
  REJECTED: '#B91C1C',
}

export function TrendCharts({ data, currency }: { data: VenueOverview; currency: string }) {
  const trend = useTrendCharts(data, currency)
  const { t } = trend
  const dailyTitle = trend.weekly ? t('trend.byWeek') : t('trend.title')
  const statusSlices: DonutSlice[] = trend.statuses.map((row) => ({
    id: row.id,
    label: String(row.label),
    value: row.value,
    display: String(row.display),
    color: STATUS_COLORS[row.id],
  }))

  return (
    <>
      {trend.showDaily && (
        <Card
          title={dailyTitle}
          actions={
            <Segmented
              label={t('trend.measure')}
              value={trend.measure}
              options={trend.measureOptions}
              onChange={trend.setMeasure}
            />
          }
        >
          <ColumnChart
            variant={trend.measure === 'revenue' ? 'area' : 'bar'}
            color={trend.measure === 'revenue' ? '#FF9F1C' : '#0F1730'}
            label={dailyTitle}
            valueLabel={t(`trend.${trend.measure}`)}
            points={trend.daily}
            format={trend.dailyFormat}
            formatAxis={trend.dailyAxis}
            height={230}
          />
        </Card>
      )}
      <Pair>
        <Card title={t('trend.hourly')} hint={trend.hourHint}>
          <ColumnChart
            variant="bar"
            color="#FF9F1C"
            label={t('trend.hourly')}
            valueLabel={t('trend.orders')}
            points={trend.hours}
            format={trend.hourFormat}
            formatAxis={trend.hourAxis}
            height={176}
            showAverage={false}
          />
        </Card>
        <Card title={t('trend.status')}>
          <DonutChart
            label={t('trend.status')}
            centerLabel={t('trend.orders')}
            slices={statusSlices}
          />
        </Card>
      </Pair>
    </>
  )
}
