import { History } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AuditList } from '@/components/admin/audit-list'
import { Pager } from '@/components/admin/pager'
import { Stack } from '@/components/admin/shared/styled'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'

import { useVenueActivity } from './helper'

export function VenueActivity({ venueId }: { venueId: string }) {
  const { t } = useTranslation('admin')
  const activity = useVenueActivity(venueId)
  if (activity.query.isError) return <LoadError onRetry={() => void activity.query.refetch()} />
  if (activity.query.isSuccess && activity.entries.length === 0) {
    return <EmptyState icon={History} title={t('audit.empty')} hint={t('audit.emptyHint')} />
  }
  return (
    <Stack>
      <Card title={t('venue.tab.activity')} hint={t('audit.hint')} flush>
        <AuditList
          label={t('venue.tab.activity')}
          entries={activity.entries}
          loading={activity.query.isLoading}
        />
      </Card>
      <Pager page={activity.page} total={activity.total} onPage={activity.setPage} />
    </Stack>
  )
}
