import { Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { OverviewAttention } from '@/components/admin/overview-attention'
import { OverviewCharts } from '@/components/admin/overview-charts'
import { OverviewActivity, RecentVenues, TopVenues } from '@/components/admin/overview-lists'
import { OverviewStats } from '@/components/admin/overview-stats'
import { Page, Split } from '@/components/admin/shared/styled'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { Segmented } from '@/components/global/segmented'
import { Skeleton } from '@/components/global/skeleton'

import { useOverviewPage } from './helper'

export function AdminPage() {
  const { t } = useTranslation('admin')
  const page = useOverviewPage()
  const { overview } = page
  if (page.redirect) return <Navigate to={page.redirect} replace />
  return (
    <Page>
      <PageHeader
        title={t('overview.title')}
        hint={t('overview.hint')}
        actions={
          <Segmented
            label={t('overview.range')}
            value={page.range}
            options={page.ranges}
            onChange={page.setRange}
          />
        }
      />
      {page.query.isError && !overview && (
        <LoadError onRetry={() => void page.query.refetch()} />
      )}
      {page.query.isLoading && (
        <>
          <Skeleton height="140px" />
          <Skeleton height="120px" />
          <Split>
            <Skeleton height="300px" />
            <Skeleton height="300px" />
          </Split>
        </>
      )}
      {overview && (
        <>
          <OverviewStats overview={overview} />
          <OverviewAttention overview={overview} />
          <OverviewCharts overview={overview} />
          <Split>
            <TopVenues overview={overview} />
            <RecentVenues overview={overview} />
          </Split>
          <OverviewActivity overview={overview} />
        </>
      )}
    </Page>
  )
}
