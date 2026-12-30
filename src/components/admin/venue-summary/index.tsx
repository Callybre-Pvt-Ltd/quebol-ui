import { useTranslation } from 'react-i18next'

import {
  Fact,
  Facts,
  Muted,
  Split,
  Stack,
  StatGrid,
} from '@/components/admin/shared/styled'
import { VenueAccess } from '@/components/admin/venue-access'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { Stat } from '@/components/global/stat'
import type { AdminVenueDetail } from '@/types/admin'
import { formatCount, menuUrl } from '@/utils/admin/format'
import { formatDate, formatMoney, timeAgo } from '@/utils/format'

export function VenueSummary({
  detail,
  onChangeAccess,
}: {
  detail: AdminVenueDetail
  onChangeAccess: () => void
}) {
  const { t } = useTranslation('admin')
  const { venue, stats } = detail
  return (
    <Stack>
      <Card>
        <StatGrid>
          <Stat label={t('venue.sales30')} value={formatMoney(stats.revenue30, venue.currency)} />
          <Stat label={t('venue.orders30')} value={formatCount(stats.orders30)} />
          <Stat label={t('venue.ordersTotal')} value={formatCount(stats.ordersTotal)} />
          <Stat
            label={t('venue.lastOrder')}
            value={stats.lastOrderAt ? timeAgo(stats.lastOrderAt) : t('never')}
          />
        </StatGrid>
      </Card>
      <Split>
        <Card title={t('venue.contact')}>
          <Facts>
            <Fact>
              <dt>{t('venue.owner')}</dt>
              <dd>
                {venue.ownerName ?? t('venues.noOwner')}
                {venue.ownerEmail && (
                  <Muted>
                    <a href={`mailto:${venue.ownerEmail}`}>{venue.ownerEmail}</a>
                  </Muted>
                )}
              </dd>
            </Fact>
            <Fact>
              <dt>{t('venue.ownerPhone')}</dt>
              <dd>
                {venue.ownerPhone ? (
                  <a href={`tel:${venue.ownerPhone}`}>{venue.ownerPhone}</a>
                ) : (
                  t('notSet')
                )}
              </dd>
            </Fact>
            <Fact>
              <dt>{t('venue.phone')}</dt>
              <dd>
                {venue.phone ? <a href={`tel:${venue.phone}`}>{venue.phone}</a> : t('notSet')}
              </dd>
            </Fact>
            <Fact>
              <dt>{t('venue.address')}</dt>
              <dd>{venue.address || t('notSet')}</dd>
            </Fact>
            <Fact>
              <dt>{t('venue.description')}</dt>
              <dd>{venue.description || t('notSet')}</dd>
            </Fact>
          </Facts>
        </Card>
        <Stack>
          <Card
            title={t('venue.access')}
            actions={
              !venue.deletedAt && (
                <Button size="sm" variant="outline" onClick={onChangeAccess}>
                  {t('venue.changeAccess')}
                </Button>
              )
            }
          >
            <VenueAccess venue={venue} />
          </Card>
          <Card title={t('venue.setup')}>
            <Facts>
              <Fact>
                <dt>{t('venue.dishes')}</dt>
                <dd>{formatCount(stats.menuItems)}</dd>
              </Fact>
              <Fact>
                <dt>{t('venue.categories')}</dt>
                <dd>{formatCount(stats.categories)}</dd>
              </Fact>
              <Fact>
                <dt>{t('venue.tables')}</dt>
                <dd>{formatCount(stats.tables)}</dd>
              </Fact>
              <Fact>
                <dt>{t('venue.link')}</dt>
                <dd>
                  <a href={menuUrl(venue.slug)} target="_blank" rel="noreferrer">
                    {menuUrl(venue.slug)}
                  </a>
                </dd>
              </Fact>
              <Fact>
                <dt>{t('venue.added')}</dt>
                <dd>{venue.createdAt ? formatDate(venue.createdAt) : t('notSet')}</dd>
              </Fact>
            </Facts>
          </Card>
        </Stack>
      </Split>
    </Stack>
  )
}
