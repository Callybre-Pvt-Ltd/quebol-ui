import { Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { Muted, Name } from '@/components/admin/shared/styled'
import { Badge } from '@/components/global/badge'
import { Card } from '@/components/global/card'
import { DataTable } from '@/components/global/data-table'
import { EmptyState } from '@/components/global/empty-state'
import type { AdminVenueDetail } from '@/types/admin'
import { formatDate } from '@/utils/format'

import { useVenueTeam } from './helper'

export function VenueTeam({ detail }: { detail: AdminVenueDetail }) {
  const { t } = useTranslation('admin')
  const navigate = useNavigate()
  const team = useVenueTeam(detail)
  return (
    <Card flush>
      <DataTable
        label={t('venue.tab.team')}
        rows={team}
        rowKey={(member) => member.userId}
        onRowClick={(member) => navigate(`/dashboard/admin/users/${member.userId}`)}
        empty={<EmptyState bare icon={Users} title={t('venue.teamEmpty')} />}
        columns={[
          {
            key: 'name',
            header: t('venue.column.name'),
            primary: true,
            render: (member) => (
              <>
                <Name>{member.name}</Name>
                <Muted>{member.email}</Muted>
              </>
            ),
          },
          {
            key: 'role',
            header: t('venue.column.role'),
            render: (member) => t(`role.${member.role}`),
          },
          {
            key: 'status',
            header: t('venue.column.status'),
            render: (member) => (
              <Badge tone={member.isActive ? 'success' : 'neutral'}>
                {member.isActive ? t('users.status.ACTIVE') : t('venue.memberOff')}
              </Badge>
            ),
          },
          {
            key: 'joined',
            header: t('venue.column.joined'),
            render: (member) => (member.joinedAt ? formatDate(member.joinedAt) : t('notSet')),
          },
        ]}
      />
    </Card>
  )
}
