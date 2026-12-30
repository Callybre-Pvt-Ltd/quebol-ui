import { useTranslation } from 'react-i18next'

import { Page } from '@/components/admin/shared/styled'
import { SystemChecks } from '@/components/admin/system-checks'
import { SystemFailures } from '@/components/admin/system-failures'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { Skeleton } from '@/components/global/skeleton'

import { useSystemPage } from './helper'

export function AdminSystemPage() {
  const { t } = useTranslation('admin')
  const query = useSystemPage()
  return (
    <Page>
      <PageHeader title={t('system.title')} hint={t('system.hint')} />
      {query.isLoading && <Skeleton height="420px" />}
      {query.isError && !query.data && <LoadError onRetry={() => void query.refetch()} />}
      {query.data && (
        <SystemChecks
          system={query.data}
          checking={query.isFetching}
          onCheck={() => void query.refetch()}
        />
      )}
      <SystemFailures />
    </Page>
  )
}
