import type { TFunction } from 'i18next'
import dayjs from 'dayjs'

import type { AdminVenue } from '@/types/admin'
import { formatDate } from '@/utils/format'

export function accessSummary(venue: AdminVenue, t: TFunction): string {
  if (!venue.accessExpiresAt) return t('admin:venue.accessUnlimited')
  const date = formatDate(venue.accessExpiresAt)
  if (venue.accessExpired) return t('admin:venue.accessEnded', { date })
  const count = Math.max(1, dayjs(venue.accessExpiresAt).diff(dayjs(), 'day') + 1)
  return t('admin:venue.accessRuns', { date, count })
}
