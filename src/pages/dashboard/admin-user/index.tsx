import { History, Store } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { AuditList } from '@/components/admin/audit-list'
import { RowActions } from '@/components/admin/row-actions'
import {
  Badges,
  Fact,
  Facts,
  Line,
  Lines,
  Muted,
  Name,
  Page,
  Split,
  Stack,
} from '@/components/admin/shared/styled'
import { UserDialogs } from '@/components/admin/user-dialogs'
import { UserStatus } from '@/components/admin/user-status'
import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { PageHeader } from '@/components/global/page-header'
import { PageSkeleton } from '@/components/global/page-skeleton'
import { userStatus } from '@/utils/admin/status'
import { formatDate } from '@/utils/format'

import { useUserPage } from './helper'

export function AdminUserPage() {
  const { t } = useTranslation('admin')
  const { query, detail, actions } = useUserPage()

  if (query.isLoading) return <PageSkeleton cards={2} />
  if (!detail) {
    return <LoadError title={t('user.notFound')} onRetry={() => void query.refetch()} />
  }

  const { user, memberships, activity } = detail
  const waiting = userStatus(user) === 'WAITLIST'
  const limits = actions.limits(user)
  return (
    <Page>
      <PageHeader
        crumbs={[{ label: t('users.title'), to: '/dashboard/admin/users' }, { label: user.fullName }]}
        title={user.fullName}
        hint={user.email}
        actions={
          <>
            {waiting && (
              <>
                <Button size="sm" variant="outline" onClick={() => actions.pick('reject', user)}>
                  {t('userAction.reject')}
                </Button>
                <Button size="sm" onClick={() => actions.pick('approve', user)}>
                  {t('userAction.approve')}
                </Button>
              </>
            )}
            <RowActions
              label={t('actionsFor', { name: user.fullName })}
              items={actions.items(user, false)}
              onPick={(id) => actions.pick(id, user)}
            />
          </>
        }
      />
      {limits && <Notice tone="info">{limits}</Notice>}

      <Split>
        <Card title={t('user.account')}>
          <Facts>
            <Fact>
              <dt>{t('users.column.status')}</dt>
              <dd>
                <UserStatus user={user} />
              </dd>
            </Fact>
            <Fact>
              <dt>{t('users.column.platformRole')}</dt>
              <dd>{t(`platformRole.${user.platformRole}`)}</dd>
            </Fact>
            <Fact>
              <dt>{t('user.email')}</dt>
              <dd>
                <a href={`mailto:${user.email}`}>{user.email}</a>
              </dd>
            </Fact>
            <Fact>
              <dt>{t('users.column.phone')}</dt>
              <dd>{user.phone ? <a href={`tel:${user.phone}`}>{user.phone}</a> : t('notSet')}</dd>
            </Fact>
            <Fact>
              <dt>{t('users.column.joined')}</dt>
              <dd>{user.createdAt ? formatDate(user.createdAt) : t('notSet')}</dd>
            </Fact>
          </Facts>
        </Card>

        <Card title={t('user.memberships')}>
          {memberships.length === 0 ? (
            <EmptyState
              bare
              icon={Store}
              title={t('user.membershipsEmpty')}
              hint={t('user.membershipsEmptyHint')}
            />
          ) : (
            <Lines>
              {memberships.map((item) => (
                <Line key={`${item.restaurantId}-${item.tenantName}-${item.role}`}>
                  <span>
                    <Name>
                      {item.restaurantId ? (
                        <Link to={`/dashboard/admin/venues/${item.restaurantId}`}>
                          {item.restaurantName}
                        </Link>
                      ) : (
                        t('user.allVenues', { name: item.tenantName })
                      )}
                    </Name>
                    {item.restaurantId && <Muted>{item.tenantName}</Muted>}
                  </span>
                  <Badges>
                    <Badge>{t(`role.${item.role}`)}</Badge>
                    {!item.isActive && <Badge tone="danger">{t('user.membershipOff')}</Badge>}
                  </Badges>
                </Line>
              ))}
            </Lines>
          )}
        </Card>
      </Split>

      <Stack>
        <Card title={t('user.activity')} hint={t('user.activityHint')} flush>
          {activity.length === 0 ? (
            <EmptyState
              bare
              icon={History}
              title={t('user.activityEmpty')}
              hint={t('user.activityEmptyHint')}
            />
          ) : (
            <AuditList label={t('user.activity')} entries={activity} />
          )}
        </Card>
      </Stack>
      <UserDialogs dialog={actions.dialog} onClose={actions.close} />
    </Page>
  )
}
