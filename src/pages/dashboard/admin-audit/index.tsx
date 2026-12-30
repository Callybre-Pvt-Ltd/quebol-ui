import { ScrollText } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AuditList } from '@/components/admin/audit-list'
import { Pager } from '@/components/admin/pager'
import { Filters, Page, SearchSlot, SelectSlot } from '@/components/admin/shared/styled'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { DateField } from '@/components/global/date-field'
import { EmptyState } from '@/components/global/empty-state'
import { FormField } from '@/components/global/field'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { SearchInput } from '@/components/global/search-input'
import { Select } from '@/components/global/select'

import { useAuditPage } from './helper'
import { Bottom } from './styled'

export function AdminAuditPage() {
  const { t } = useTranslation('admin')
  const page = useAuditPage()
  const { list } = page
  const empty = page.query.isSuccess && page.entries.length === 0
  return (
    <Page>
      <PageHeader title={t('audit.title')} hint={t('audit.hint')} />
      <Filters>
        <SearchSlot>
          <FormField label={t('audit.searchLabel')}>
            <SearchInput value={list.search} onChange={list.setSearch} placeholder={t('audit.search')} />
          </FormField>
        </SearchSlot>
        <SearchSlot>
          <FormField label={t('audit.actionLabel')}>
            <Select
              value={page.action}
              options={page.actionOptions}
              onChange={(value) => list.set('action', value)}
            />
          </FormField>
        </SearchSlot>
        <SelectSlot>
          <DateField label={t('audit.from')} value={page.from} onChange={page.setFrom} />
        </SelectSlot>
        <SelectSlot>
          <DateField label={t('audit.to')} value={page.to} onChange={page.setTo} />
        </SelectSlot>
        {page.filtered && (
          <Bottom>
            <Button variant="ghost" onClick={list.clear}>
              {t('clearFilters')}
            </Button>
          </Bottom>
        )}
      </Filters>
      {page.query.isError ? (
        <LoadError onRetry={() => void page.query.refetch()} />
      ) : (
        <Card flush>
          {empty ? (
            <EmptyState
              bare
              icon={ScrollText}
              title={page.filtered ? t('audit.filtered') : t('audit.empty')}
              hint={page.filtered ? t('audit.filteredHint') : t('audit.emptyHint')}
            />
          ) : (
            <AuditList
              label={t('audit.title')}
              entries={page.entries}
              loading={page.query.isLoading}
            />
          )}
        </Card>
      )}
      <Pager page={list.page} total={page.total} onPage={list.setPage} />
    </Page>
  )
}
