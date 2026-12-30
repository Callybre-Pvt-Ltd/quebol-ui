import type { TFunction } from 'i18next'

import type { AdminVenueDetail } from '@/types/admin'
import type { OpeningHours } from '@/types/restaurant'
import { formatMoment } from '@/utils/admin/format'
import { formatMoney } from '@/utils/format'

const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const

export interface ConfigRow {
  key: string
  label: string
  value: string
}

export function orderingRows({ venue, config }: AdminVenueDetail, t: TFunction): ConfigRow[] {
  const row = (key: string, value: string) => ({ key, label: t(`admin:venue.config.${key}`), value })
  return [
    row('accepting', config.orderingEnabled ? t('admin:venue.config.on') : t('admin:venue.config.off')),
    ...(config.orderingPausedNote ? [row('pausedNote', config.orderingPausedNote)] : []),
    ...(config.closedUntil ? [row('closedUntil', formatMoment(config.closedUntil))] : []),
    row(
      'minOrder',
      config.minOrderAmount > 0
        ? formatMoney(config.minOrderAmount, venue.currency)
        : t('admin:venue.config.noMinimum'),
    ),
    row(
      'prep',
      config.defaultPrepMinutes
        ? t('admin:venue.config.prepMinutes', { count: config.defaultPrepMinutes })
        : t('admin:notSet'),
    ),
  ]
}

export function billingRows({ config }: AdminVenueDetail, t: TFunction): ConfigRow[] {
  const row = (key: string, value: string) => ({ key, label: t(`admin:venue.config.${key}`), value })
  const none = t('admin:venue.config.noMinimum')
  return [
    row('tax', config.taxPercent > 0 ? `${config.taxLabel} ${config.taxPercent}%` : none),
    row('service', config.serviceChargePercent > 0 ? `${config.serviceChargePercent}%` : none),
    row('payments', config.onlinePayments ? t('admin:venue.config.on') : t('admin:venue.config.off')),
  ]
}

export function guestRows({ venue }: AdminVenueDetail, t: TFunction): ConfigRow[] {
  const row = (key: string, value: string) => ({ key, label: t(`admin:venue.config.${key}`), value })
  return [
    row(
      'waiter',
      venue.waiterCallEnabled ? t('admin:venue.config.on') : t('admin:venue.config.off'),
    ),
    row(
      'geofence',
      venue.isGeofenceEnabled
        ? t('admin:venue.config.geofenceOn', { count: venue.geofenceRadiusMeters })
        : t('admin:venue.config.off'),
    ),
    row('veg', venue.isPureVeg ? t('admin:venue.config.yes') : t('admin:venue.config.no')),
  ]
}

export function hoursRows(hours: OpeningHours | null, t: TFunction): ConfigRow[] {
  if (!hours) return []
  return DAYS.map((day) => {
    const entry = hours[day]
    const slots = entry?.slots?.length
      ? entry.slots
      : entry?.opens && entry.closes
        ? [{ opens: entry.opens, closes: entry.closes }]
        : []
    return {
      key: day,
      label: t(`admin:venue.day.${day}`),
      value:
        !entry || entry.closed || slots.length === 0
          ? t('admin:venue.config.closed')
          : slots.map((slot) => t('admin:venue.config.slot', { ...slot })).join(', '),
    }
  })
}
