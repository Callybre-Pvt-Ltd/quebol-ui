import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { RowActions } from '@/components/admin/row-actions'
import { Muted, Name } from '@/components/admin/shared/styled'
import { UserStatus } from '@/components/admin/user-status'
import { Badge } from '@/components/global/badge'
import { DataTable } from '@/components/global/data-table'
import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import type { AdminUser } from '@/types/admin'
import { formatDate } from '@/utils/format'

import { venueLabel } from './helper'

export function UserTable({
  users,
  loading,
  empty,
  isSelf,
  items,
  onPick,
}: {
  users: AdminUser[]
  loading: boolean
  empty: ReactNode
  isSelf: (user: AdminUser) => boolean
  items: (user: AdminUser) => ActionMenuItem[]
  onPick: (id: string, user: AdminUser) => void
}) {
  const { t } = useTranslation('admin')
  return (
    <DataTable
      label={t('users.title')}
      rows={users}
      loading={loading}
      empty={empty}
      rowKey={(user) => user.id}
      onRowClick={(user) => onPick('view', user)}
      columns={[
        {
          key: 'user',
          header: t('users.column.user'),
          primary: true,
          render: (user) => (
            <>
              <Name>
                {user.fullName}
                {isSelf(user) && ` (${t('users.you')})`}
              </Name>
              <Muted>{user.email}</Muted>
            </>
          ),
        },
        {
          key: 'status',
          header: t('users.column.status'),
          render: (user) => <UserStatus user={user} />,
        },
        {
          key: 'platformRole',
          header: t('users.column.platformRole'),
          render: (user) =>
            user.isSuperAdmin ? (
              <Badge tone="ink">{t('platformRole.SUPER_ADMIN')}</Badge>
            ) : (
              t('platformRole.USER')
            ),
        },
        {
          key: 'venue',
          header: t('users.column.venue'),
          render: (user) => venueLabel(user, t),
        },
        {
          key: 'joined',
          header: t('users.column.joined'),
          render: (user) => (user.createdAt ? formatDate(user.createdAt) : t('notSet')),
        },
        {
          key: 'actions',
          header: '',
          align: 'right',
          width: '56px',
          render: (user) => (
            <RowActions
              label={t('actionsFor', { name: user.fullName })}
              items={items(user)}
              onPick={(id) => onPick(id, user)}
            />
          ),
        },
      ]}
    />
  )
}
