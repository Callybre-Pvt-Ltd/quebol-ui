import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import type { AdminVenue } from '@/types/admin'
import { VENUE_STATUS_TONE, venueStatus } from '@/utils/admin/status'

export function VenueStatus({ venue }: { venue: AdminVenue }) {
  const { t } = useTranslation('admin')
  const status = venueStatus(venue)
  return <Badge tone={VENUE_STATUS_TONE[status]}>{t(`venues.status.${status}`)}</Badge>
}
