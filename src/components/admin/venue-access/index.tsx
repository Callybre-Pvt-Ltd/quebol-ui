import { useTranslation } from 'react-i18next'

import { Muted, Text } from '@/components/admin/shared/styled'
import type { AdminVenue } from '@/types/admin'

import { accessSummary } from './helper'

export function VenueAccess({ venue }: { venue: AdminVenue }) {
  const { t } = useTranslation('admin')
  return (
    <Text as="div">
      {accessSummary(venue, t)}
      {venue.accessNote && (
        <Muted>
          {t('venue.accessNote')}: {venue.accessNote}
        </Muted>
      )}
    </Text>
  )
}
