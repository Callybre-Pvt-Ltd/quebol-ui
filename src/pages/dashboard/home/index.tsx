import { Download, ExternalLink, FileSpreadsheet, QrCode } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { PublishBar } from '@/components/dashboard/publish-bar'
import { VenueScreen } from '@/components/dashboard/venue-screen'
import { ActionMenu } from '@/components/global/action-menu'
import { ButtonLink } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { PageHeader } from '@/components/global/page-header'
import { ActivityFeed } from '@/components/overview/activity-feed'
import { DishInsights } from '@/components/overview/dish-insights'
import { GuestInsights } from '@/components/overview/guest-insights'
import { LiveStrip } from '@/components/overview/live-strip'
import { PeriodSummary } from '@/components/overview/period-summary'
import { TrendCharts } from '@/components/overview/trend-charts'
import type { Restaurant } from '@/types/restaurant'

import { useHomePage } from './helper'
import { Page, Split, Stack } from './styled'

export function HomePage() {
  return <VenueScreen cards={4}>{(restaurant) => <HomeBody key={restaurant.id} restaurant={restaurant} />}</VenueScreen>
}

function HomeBody({ restaurant }: { restaurant: Restaurant }) {
  const { t } = useTranslation('overview')
  const page = useHomePage(restaurant)
  const { data } = page

  return (
    <Page>
      <PageHeader
        title={t('title')}
        hint={t('hint')}
        actions={
          <>
            <ButtonLink
              external
              variant="outline"
              size="sm"
              to={`/r/${restaurant.slug}`}
              leftIcon={<ExternalLink aria-hidden />}
            >
              {t('viewMenu')}
            </ButtonLink>
            <ActionMenu
              label={t('export')}
              loading={page.exporting}
              triggerIcon={<Download aria-hidden />}
              items={[
                { id: 'orders', label: t('exportOrders'), icon: <FileSpreadsheet aria-hidden /> },
                { id: 'items', label: t('exportItems'), icon: <FileSpreadsheet aria-hidden /> },
              ]}
              onPick={(id) => page.exportFile(id as 'orders' | 'items')}
            />
          </>
        }
      />

      {!restaurant.isPublished && <PublishBar restaurantId={restaurant.id} slug={restaurant.slug} />}
      {page.stopped && (
        <Notice
          tone="warning"
          title={t('paused.title')}
          action={
            <ButtonLink to="/dashboard/settings?section=ordering" size="sm" variant="outline">
              {t('paused.action')}
            </ButtonLink>
          }
        >
          {page.closedUntil ? t('paused.closed', { until: page.closedUntil }) : t('paused.body')}
        </Notice>
      )}

      {page.overview.isError && !data ? (
        <LoadError onRetry={() => void page.overview.refetch()} />
      ) : (
        <>
          <LiveStrip live={data?.live} currency={restaurant.currency} />
          <PeriodSummary
            data={data}
            currency={restaurant.currency}
            range={page.range}
            options={page.rangeOptions}
            onRange={page.setRange}
          />
          {data && data.current.orders === 0 && (
            <Card>
              <EmptyState
                bare
                icon={QrCode}
                title={t('empty.title')}
                hint={t('empty.hint')}
                action={
                  <ButtonLink to="/dashboard/tables" variant="outline">
                    {t('empty.action')}
                  </ButtonLink>
                }
              />
            </Card>
          )}
          <Split>
            <Stack>
              {data && data.current.orders > 0 && <TrendCharts data={data} currency={restaurant.currency} />}
              <DishInsights
                restaurantId={restaurant.id}
                rangeDays={page.rangeDays}
                data={data}
                currency={restaurant.currency}
              />
            </Stack>
            <Stack>
              <ActivityFeed restaurantId={restaurant.id} />
              <GuestInsights
                restaurantId={restaurant.id}
                rangeDays={page.rangeDays}
                currency={restaurant.currency}
              />
            </Stack>
          </Split>
        </>
      )}
    </Page>
  )
}
