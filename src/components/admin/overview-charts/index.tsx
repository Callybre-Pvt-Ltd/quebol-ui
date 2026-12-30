import { useTranslation } from 'react-i18next'

import { Split, Text } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import { ColumnChart } from '@/components/global/column-chart'
import { DonutChart } from '@/components/global/donut-chart'
import { Segmented } from '@/components/global/segmented'
import type { AdminOverview } from '@/types/admin'

import { useOverviewCharts } from './helper'

export function OverviewCharts({ overview }: { overview: AdminOverview }) {
  const { t } = useTranslation('admin')
  const { measure, setMeasure, measures, trade, venues, healthSlices, channelSlices } =
    useOverviewCharts(overview)
  const hasOrders = channelSlices.some((slice) => slice.value > 0)
  const hasVenues = healthSlices.some((slice) => slice.value > 0)

  return (
    <>
      <Split>
        <Card
          title={trade.title}
          actions={
            <Segmented
              label={t('overview.measure')}
              value={measure}
              options={measures}
              onChange={setMeasure}
            />
          }
        >
          {trade.empty ? (
            <Text>{t('overview.ordersChartEmpty')}</Text>
          ) : (
            <ColumnChart
              variant={trade.variant}
              color={trade.color}
              label={trade.title}
              valueLabel={trade.valueLabel}
              points={trade.points}
              format={trade.format}
              formatAxis={trade.formatAxis}
              height={230}
            />
          )}
        </Card>
        <Card title={t('overview.venuesChart')}>
          {venues.empty ? (
            <Text>{t('overview.venuesChartEmpty')}</Text>
          ) : (
            <ColumnChart
              variant="bar"
              color="#3FAE6A"
              label={t('overview.venuesChart')}
              valueLabel={t('overview.venues')}
              points={venues.points}
              format={venues.format}
              formatAxis={venues.formatAxis}
              height={230}
            />
          )}
        </Card>
      </Split>

      <Split>
        <Card title="Venue health" hint="Distribution across active, draft, and suspended venues.">
          {hasVenues ? (
            <DonutChart
              label="Venue health"
              centerLabel="Venues"
              slices={healthSlices}
            />
          ) : (
            <Text>{t('overview.venuesChartEmpty')}</Text>
          )}
        </Card>
        <Card title="Order channels" hint="Dine-in vs parcel split for the selected range.">
          {hasOrders ? (
            <DonutChart
              label="Order channels"
              centerLabel="Orders"
              slices={channelSlices}
            />
          ) : (
            <Text>{t('overview.ordersChartEmpty')}</Text>
          )}
        </Card>
      </Split>
    </>
  )
}
