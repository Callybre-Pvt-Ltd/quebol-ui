import { UserCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { RowActions } from '@/components/admin/row-actions'
import { Buttons, Filters, Muted, Name, Page, SearchSlot } from '@/components/admin/shared/styled'
import { UserDialogs } from '@/components/admin/user-dialogs'
import { Button, ButtonLink } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { DataTable } from '@/components/global/data-table'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { PageHeader } from '@/components/global/page-header'
import { SearchInput } from '@/components/global/search-input'
import { formatDate, timeAgo } from '@/utils/format'

import { useWaitlistPage } from './helper'

export function AdminWaitlistPage() {
  const { t } = useTranslation('admin')
  const page = useWaitlistPage()
  const { actions } = page
  return (
    <Page>
      <PageHeader title={t('waitlist.title')} hint={t('waitlist.hint')} />
      {page.openRegistration && (
        <Notice
          tone="info"
          action={
            <ButtonLink size="sm" variant="outline" to="/dashboard/admin/settings">
              {t('waitlist.changeSetting')}
            </ButtonLink>
          }
        >
          {t('waitlist.openOn')}
        </Notice>
      )}
      {page.searchable && (
        <Filters>
          <SearchSlot>
            <SearchInput value={page.search} onChange={page.setSearch} placeholder={t('users.search')} />
          </SearchSlot>
        </Filters>
      )}
      {page.query.isError ? (
        <LoadError onRetry={() => void page.query.refetch()} />
      ) : (
        <Card flush>
          <DataTable
            label={t('waitlist.title')}
            rows={page.people}
            loading={page.query.isLoading}
            rowKey={(person) => person.id}
            onRowClick={(person) => actions.pick('view', person)}
            empty={
              <EmptyState
                bare
                icon={UserCheck}
                title={page.search ? t('waitlist.filtered') : t('waitlist.empty')}
                hint={page.search ? undefined : t('waitlist.emptyHint')}
              />
            }
            columns={[
              {
                key: 'person',
                header: t('waitlist.column.person'),
                primary: true,
                render: (person) => (
                  <>
                    <Name>{person.fullName}</Name>
                    <Muted>{person.email}</Muted>
                  </>
                ),
              },
              {
                key: 'phone',
                header: t('waitlist.column.phone'),
                render: (person) => person.phone ?? t('notSet'),
              },
              {
                key: 'waiting',
                header: t('waitlist.column.waiting'),
                render: (person) =>
                  person.createdAt ? (
                    <span>
                      {formatDate(person.createdAt)}
                      <Muted>{timeAgo(person.createdAt)}</Muted>
                    </span>
                  ) : (
                    t('notSet')
                  ),
              },
              {
                key: 'decide',
                header: '',
                align: 'right',
                render: (person) => (
                  <Buttons>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(event) => {
                        event.stopPropagation()
                        actions.pick('approve', person)
                      }}
                    >
                      {t('userAction.approve')}
                    </Button>
                    <RowActions
                      label={t('actionsFor', { name: person.fullName })}
                      items={actions.items(person, true)}
                      onPick={(id) => actions.pick(id, person)}
                    />
                  </Buttons>
                ),
              },
            ]}
          />
        </Card>
      )}
      <UserDialogs dialog={actions.dialog} onClose={actions.close} />
    </Page>
  )
}
