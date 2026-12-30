import { LifeBuoy } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Pager } from '@/components/admin/pager'
import { Muted, Name, Page } from '@/components/admin/shared/styled'
import { SupportThread } from '@/components/admin/support-thread'
import { Badge } from '@/components/global/badge'
import { Card } from '@/components/global/card'
import { DataTable } from '@/components/global/data-table'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { Segmented } from '@/components/global/segmented'
import { SUPPORT_STATUS_TONE } from '@/utils/admin/status'
import { formatDate, timeAgo } from '@/utils/format'

import { useSupportPage } from './helper'

export function AdminSupportPage() {
  const { t } = useTranslation('admin')
  const page = useSupportPage()
  return (
    <Page>
      <PageHeader title={t('support.title')} hint={t('support.hint')} />
      <Segmented
        label={t('support.filter')}
        value={page.status}
        options={page.statusOptions}
        onChange={page.setStatus}
      />
      {page.query.isError ? (
        <LoadError onRetry={() => void page.query.refetch()} />
      ) : (
        <Card flush>
          <DataTable
            label={t('support.title')}
            rows={page.requests}
            loading={page.query.isLoading}
            rowKey={(request) => request.id}
            onRowClick={page.setOpen}
            empty={
              <EmptyState
                bare
                icon={LifeBuoy}
                title={t('support.empty')}
                hint={t('support.emptyHint')}
              />
            }
            columns={[
              {
                key: 'request',
                header: t('support.column.request'),
                primary: true,
                render: (request) => (
                  <>
                    <Name>{request.subject}</Name>
                    <Muted>{request.restaurantName}</Muted>
                  </>
                ),
              },
              {
                key: 'status',
                header: t('support.column.status'),
                render: (request) => (
                  <Badge tone={SUPPORT_STATUS_TONE[request.status]}>
                    {t(`support.status.${request.status}`)}
                  </Badge>
                ),
              },
              {
                key: 'category',
                header: t('support.column.category'),
                render: (request) => t(`support.category.${request.category}`),
              },
              {
                key: 'sent',
                header: t('support.column.sent'),
                render: (request) => (
                  <span>
                    {formatDate(request.createdAt)}
                    <Muted>{timeAgo(request.createdAt)}</Muted>
                  </span>
                ),
              },
            ]}
          />
        </Card>
      )}
      <Pager page={page.list.page} total={page.total} onPage={page.list.setPage} />
      {page.open && (
        <SupportThread key={page.open.id} request={page.open} onClose={page.close} />
      )}
    </Page>
  )
}
