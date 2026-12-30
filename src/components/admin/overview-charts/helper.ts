import { useState } from 'react'
import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'

import type { AdminOverview } from '@/types/admin'
import { formatCompactMoney, formatCount } from '@/utils/admin/format'
import { formatDate, formatMoney } from '@/utils/format'

type Measure = 'sales' | 'orders' | 'parcels'

/** A chart may ask for a mark between two whole numbers. Nobody opens half a restaurant. */
function wholeOnly(value: number): string {
  return Number.isInteger(value) ? formatCount(value) : ''
}

export function useOverviewCharts({ daily, venues, orders, parcels }: AdminOverview) {
  const { t } = useTranslation('admin')
  const [measure, setMeasure] = useState<Measure>('sales')
  const money = measure === 'sales'
  const parcelView = measure === 'parcels'
  const plot = (pick: (entry: AdminOverview['daily'][number]) => number) =>
    daily.map((entry) => ({
      key: entry.day,
      label: formatDate(entry.day),
      tick: dayjs(entry.day).format('D MMM'),
      value: pick(entry),
    }))
  const measures: { value: Measure; label: string }[] = [
    { value: 'sales', label: t('overview.measureSales') },
    { value: 'orders', label: t('overview.orders') },
    ...(parcels ? [{ value: 'parcels' as const, label: 'Parcels' }] : []),
  ]
  const parcelOrders = parcels?.inRange ?? 0
  const dineInOrders = Math.max(0, orders.inRange - parcelOrders)

  return {
    measure,
    setMeasure,
    measures,
    trade: {
      title: money ? t('overview.salesChart') : parcelView ? 'Parcel orders' : t('overview.ordersChart'),
      valueLabel: money ? t('overview.sales') : parcelView ? 'Parcels' : t('overview.orders'),
      format: money ? (value: number) => formatMoney(value) : formatCount,
      formatAxis: money ? formatCompactMoney : wholeOnly,
      points: plot((entry) => (money ? entry.revenue : parcelView ? (entry.parcels ?? 0) : entry.orders)),
      empty: daily.every((entry) => (parcelView ? (entry.parcels ?? 0) === 0 : entry.orders === 0)),
      variant: money ? ('area' as const) : ('bar' as const),
      color: money ? '#FF9F1C' : parcelView ? '#3B82F6' : '#0F1730',
    },
    venues: {
      points: plot((entry) => entry.newVenues),
      empty: daily.every((entry) => entry.newVenues === 0),
      format: formatCount,
      formatAxis: wholeOnly,
    },
    healthSlices: [
      { id: 'active', label: 'Active', value: venues.active, color: '#3FAE6A' },
      { id: 'unpublished', label: 'Draft', value: venues.unpublished, color: '#FF9F1C' },
      { id: 'suspended', label: 'Suspended', value: venues.suspended, color: '#D9441A' },
    ],
    channelSlices: [
      { id: 'dinein', label: 'Dine In', value: dineInOrders, color: '#0F1730' },
      { id: 'parcel', label: 'Parcel', value: parcelOrders, color: '#FF9F1C' },
    ],
  }
}
