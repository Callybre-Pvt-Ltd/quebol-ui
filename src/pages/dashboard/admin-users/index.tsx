import { Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Pager } from '@/components/admin/pager'
import { Filters, Page, SearchSlot, SelectSlot } from '@/components/admin/shared/styled'
import { UserDialogs } from '@/components/admin/user-dialogs'
import { UserTable } from '@/components/admin/user-table'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { PageHeader } from '@/components/global/page-header'
import { SearchInput } from '@/components/global/search-input'
import { Select } from '@/components/global/select'

import { useUsersPage } from './helper'

export function AdminUsersPage() {
  const { t } = useTranslation('admin')
  const page = useUsersPage()
  const { list, actions } = page
  return (
    <Page>
      <PageHeader title={t('users.title')} hint={t('users.hint')} />
      <Filters>
        <SearchSlot>
          <SearchInput value={list.search} onChange={list.setSearch} placeholder={t('users.search')} />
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
            value={page.platformRole}
            options={page.roleOptions}
            onChange={(value) => list.set('role', value)}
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
          <UserTable
            users={page.users}
            loading={page.query.isLoading}
            isSelf={actions.isSelf}
            items={(user) => actions.items(user, true)}
            onPick={actions.pick}
            empty={
              <EmptyState
                bare
                icon={Users}
                title={page.filtered ? t('users.filtered') : t('users.empty')}
                hint={page.filtered ? t('users.filteredHint') : t('users.emptyHint')}
              />
            }
          />
        </Card>
      )}
      <Pager page={list.page} total={page.total} onPage={list.setPage} />
      <UserDialogs dialog={actions.dialog} onClose={actions.close} />
    </Page>
  )
}
