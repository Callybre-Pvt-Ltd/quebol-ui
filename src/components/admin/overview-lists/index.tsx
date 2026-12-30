import { History } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AuditList } from '@/components/admin/audit-list'
import { Line, Lines, Muted, Name, Text } from '@/components/admin/shared/styled'
import { Badge } from '@/components/global/badge'
import { BarList } from '@/components/global/bar-list'
import { ButtonLink } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import type { AdminOverview } from '@/types/admin'
import { formatDate, formatMoney } from '@/utils/format'

import { RowLink } from './styled'

interface Props {
  overview: AdminOverview
}

export function TopVenues({ overview }: Props) {
  const { t } = useTranslation('admin')
  return (
    <Card title={t('overview.topVenues')} hint={t('overview.topVenuesHint')}>
      {overview.topVenues.length === 0 ? (
        <Text>{t('overview.topVenuesEmpty')}</Text>
      ) : (
        <BarList
          label={t('overview.topVenues')}
          items={overview.topVenues.map((venue) => ({
            id: venue.restaurantId,
            label: (
              <RowLink to={`/dashboard/admin/venues/${venue.restaurantId}`}>{venue.name}</RowLink>
            ),
            value: venue.revenue,
            display: formatMoney(venue.revenue),
            meta: t('overview.orderCount', { count: venue.orders }),
          }))}
        />
      )}
    </Card>
  )
}

export function RecentVenues({ overview }: Props) {
  const { t } = useTranslation('admin')
  return (
    <Card
      title={t('overview.recentVenues')}
      actions={
        <ButtonLink size="sm" variant="ghost" to="/dashboard/admin/venues">
          {t('overview.seeAll')}
        </ButtonLink>
      }
    >
      {overview.recentVenues.length === 0 ? (
        <Text>{t('overview.recentVenuesEmpty')}</Text>
      ) : (
        <Lines>
          {overview.recentVenues.map((venue) => (
            <Line key={venue.restaurantId}>
              <span>
                <Name>
                  <RowLink to={`/dashboard/admin/venues/${venue.restaurantId}`}>
                    {venue.name}
                  </RowLink>
                </Name>
                <Muted>
                  {venue.ownerName ?? t('venues.noOwner')}, {formatDate(venue.createdAt)}
                </Muted>
              </span>
              {!venue.isPublished && <Badge>{t('venues.status.UNPUBLISHED')}</Badge>}
            </Line>
          ))}
        </Lines>
      )}
    </Card>
  )
}

export function OverviewActivity({ overview }: Props) {
  const { t } = useTranslation('admin')
  return (
    <Card
      flush
      title={t('overview.activity')}
      actions={
        <ButtonLink size="sm" variant="ghost" to="/dashboard/admin/audit">
          {t('overview.seeAll')}
        </ButtonLink>
      }
    >
      {overview.recentActivity.length === 0 ? (
        <EmptyState
          bare
          icon={History}
          title={t('audit.empty')}
          hint={t('overview.activityEmpty')}
        />
      ) : (
        <AuditList label={t('overview.activity')} entries={overview.recentActivity} />
      )}
    </Card>
  )
}
