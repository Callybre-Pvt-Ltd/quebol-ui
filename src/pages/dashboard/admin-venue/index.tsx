import { LifeBuoy, Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { RowActions } from '@/components/admin/row-actions'
import { Page } from '@/components/admin/shared/styled'
import { VenueActivity } from '@/components/admin/venue-activity'
import { VenueConfig } from '@/components/admin/venue-config'
import { VenueDialogs } from '@/components/admin/venue-dialogs'
import { VenueMenu } from '@/components/admin/venue-menu'
import { VenueOrders } from '@/components/admin/venue-orders'
import { VenueStatus } from '@/components/admin/venue-status'
import { VenueSummary } from '@/components/admin/venue-summary'
import { VenueTeam } from '@/components/admin/venue-team'
import { VenueUsage } from '@/components/admin/venue-usage'
import { Button } from '@/components/global/button'
import { ErrorBoundary } from '@/components/global/error-boundary'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { PageSkeleton } from '@/components/global/page-skeleton'
import { Segmented } from '@/components/global/segmented'

import { useVenuePage } from './helper'
import { TitleRow } from './styled'

export function AdminVenuePage() {
  const { t } = useTranslation('admin')
  const { query, detail, actions, tab, tabs, setTab } = useVenuePage()

  if (query.isLoading) return <PageSkeleton cards={4} />
  if (!detail) {
    return <LoadError title={t('venue.notFound')} onRetry={() => void query.refetch()} />
  }

  const { venue } = detail
  return (
    <Page>
      <PageHeader
        crumbs={[{ label: t('venues.title'), to: '/dashboard/admin/venues' }, { label: venue.name }]}
        title={
          <TitleRow>
            {venue.name}
            <VenueStatus venue={venue} />
          </TitleRow>
        }
        hint={t(`kind.${venue.venueKind}`)}
        actions={
          <>
            {!venue.deletedAt && (
              <>
                <Button size="sm" variant="outline" onClick={() => actions.pick('edit', venue)}>
                  {t('venueAction.edit')}
                </Button>
                {actions.isOwn(venue) ? (
                  <Button
                    size="sm"
                    leftIcon={<Store aria-hidden />}
                    onClick={() => actions.pick('openOwn', venue)}
                  >
                    {t('venueAction.openOwn')}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    leftIcon={<LifeBuoy aria-hidden />}
                    onClick={() => actions.pick('support', venue)}
                  >
                    {t('venueAction.support')}
                  </Button>
                )}
              </>
            )}
            <RowActions
              label={t('actionsFor', { name: venue.name })}
              items={actions.items(venue, false)}
              onPick={(id) => actions.pick(id, venue)}
            />
          </>
        }
      />
      <Segmented
        variant="tabs"
        label={t('venue.tab.label')}
        value={tab}
        options={tabs}
        onChange={setTab}
      />
      <ErrorBoundary key={tab} area="admin.venue" variant="inline">
        {tab === 'summary' && (
          <VenueSummary detail={detail} onChangeAccess={() => actions.pick('access', venue)} />
        )}
        {tab === 'orders' && <VenueOrders venue={venue} />}
        {tab === 'menu' && <VenueMenu venue={venue} />}
        {tab === 'team' && <VenueTeam detail={detail} />}
        {tab === 'config' && <VenueConfig detail={detail} />}
        {tab === 'usage' && <VenueUsage venue={venue} />}
        {tab === 'activity' && <VenueActivity venueId={venue.id} />}
      </ErrorBoundary>
      <VenueDialogs dialog={actions.dialog} onClose={actions.close} />
    </Page>
  )
}
