import { Plus, Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Pager } from '@/components/admin/pager'
import { Filters, Page, SearchSlot, SelectSlot } from '@/components/admin/shared/styled'
import { VenueDialogs } from '@/components/admin/venue-dialogs'
import { VenueForm } from '@/components/admin/venue-form'
import { VenueTable } from '@/components/admin/venue-table'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { SearchInput } from '@/components/global/search-input'
import { Select } from '@/components/global/select'

import { useVenuesPage } from './helper'

export function AdminVenuesPage() {
  const { t } = useTranslation('admin')
  const page = useVenuesPage()
  const { list, actions } = page
  return (
    <Page>
      <PageHeader
        title={t('venues.title')}
        hint={t('venues.hint')}
        actions={
          <Button size="sm" leftIcon={<Plus aria-hidden />} onClick={page.openAdd}>
            {t('venues.add')}
          </Button>
        }
      />
      <Filters>
        <SearchSlot>
          <SearchInput value={list.search} onChange={list.setSearch} placeholder={t('venues.search')} />
        </SearchSlot>
        <SelectSlot>
          <Select
            value={page.status}
            options={page.statusOptions}
            onChange={(value) => list.set('status', value)}
          />
        </SelectSlot>
        <SelectSlot>
          <Select
            value={page.kind}
            options={page.kindOptions}
            onChange={(value) => list.set('kind', value)}
          />
        </SelectSlot>
        <SelectSlot>
          <Select
            value={page.sort}
            options={page.sortOptions}
            onChange={(value) => list.set('sort', value)}
          />
        </SelectSlot>
        {page.filtered && (
          <Button variant="ghost" onClick={list.clear}>
            {t('clearFilters')}
          </Button>
        )}
      </Filters>

      {page.query.isError ? (
        <LoadError onRetry={() => void page.query.refetch()} />
      ) : (
        <Card flush>
          <VenueTable
            venues={page.venues}
            loading={page.query.isLoading}
            items={(venue) => actions.items(venue, true)}
            onPick={actions.pick}
            empty={
              <EmptyState
                bare
                icon={Store}
                title={page.filtered ? t('venues.filtered') : t('venues.empty')}
                hint={page.filtered ? t('venues.filteredHint') : t('venues.emptyHint')}
              />
            }
          />
        </Card>
      )}
      <Pager page={list.page} total={page.total} onPage={list.setPage} />

      <VenueDialogs dialog={actions.dialog} onClose={actions.close} />
      {page.adding && <VenueForm venue={null} onClose={page.closeAdd} />}
    </Page>
  )
}
