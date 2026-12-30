import { UserPlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { InviteMemberModal } from '@/components/dashboard/invite-member-modal'
import { ActionMenu } from '@/components/global/action-menu'
import { Avatar } from '@/components/global/avatar'
import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { LoadError } from '@/components/global/load-error'
import { Notice } from '@/components/global/notice'
import { PageHeader } from '@/components/global/page-header'
import { Select } from '@/components/global/select'
import { Skeleton } from '@/components/global/skeleton'
import type { UserRole } from '@/types/auth'

import { ASSIGNABLE_ROLES, formatInviteDate, useTeamPanel } from './helper'
import { List, Main, Meta, Name, NameRow, Page, RolePick, Roles, Row, RowActions } from './styled'

export function TeamPanel() {
  const { t } = useTranslation('dashboard')
  const team = useTeamPanel()
  // Ownership is only offered to an owner. The API refuses it from anybody else too.
  const roleOptions = ASSIGNABLE_ROLES.filter(
    (role) => role !== 'OWNER' || team.canAssignOwner,
  ).map((role) => ({ value: role, label: t(`team.roles.${role}`) }))

  return (
    <Page>
      <PageHeader
        title={t('team.title')}
        hint={t('team.hint')}
        actions={
          team.canManage && (
            <Button size="sm" leftIcon={<UserPlus aria-hidden />} onClick={team.openInvite}>
              {t('team.invite')}
            </Button>
          )
        }
      />
      {team.actionError && <Notice tone="danger">{team.actionError}</Notice>}
      {team.isLoading && <Skeleton height="260px" />}
      {team.isError && <LoadError onRetry={team.refetch} />}

      {team.invites.length > 0 && (
        <Card flush title={t('team.pendingSection')}>
          <List>
            {team.invites.map((invite) => (
              <Row key={invite.id} $dim>
                <Avatar name={invite.fullName || invite.email} />
                <Main>
                  <NameRow>
                    <Name>{invite.fullName || invite.email}</Name>
                    <Badge tone="warning">{t('team.pending')}</Badge>
                  </NameRow>
                  <Meta>{invite.email}</Meta>
                  <Meta>{t('team.expires', { date: formatInviteDate(invite.expiresAt) })}</Meta>
                </Main>
                {team.canManage && (
                  <RowActions>
                    <RolePick>
                      <Select
                        value={invite.role}
                        options={roleOptions}
                        disabled={team.busyId === invite.id}
                        onChange={(role) => team.setInviteRole(invite, role as UserRole)}
                      />
                    </RolePick>
                    <Button
                      size="sm"
                      variant="ghost"
                      loading={team.busyId === invite.id}
                      onClick={() => team.revokeInvite(invite.id)}
                    >
                      {t('team.cancelInvite')}
                    </Button>
                  </RowActions>
                )}
              </Row>
            ))}
          </List>
        </Card>
      )}

      {team.members.length > 0 && (
        <Card flush title={t('team.membersSection')} hint={t('team.count', { count: team.members.length })}>
          <List>
            {team.members.map((member) => {
              const isSelf = member.id === team.currentUserId
              const editable = team.canManage && !isSelf && (member.role !== 'OWNER' || team.canAssignOwner)
              return (
                <Row key={member.id} $dim={!member.isActive}>
                  <Avatar name={member.fullName || member.email} />
                  <Main>
                    <NameRow>
                      <Name>{member.fullName}</Name>
                      {!editable && <Badge>{t(`team.roles.${member.role}`)}</Badge>}
                      {isSelf && <Badge tone="brand">{t('team.you')}</Badge>}
                      {!member.hasJoined && <Badge tone="warning">{t('team.pending')}</Badge>}
                      {!member.isActive && <Badge tone="danger">{t('team.disabled')}</Badge>}
                    </NameRow>
                    <Meta>{member.email}</Meta>
                  </Main>
                  {editable && (
                    <RowActions>
                      <RolePick>
                        <Select
                          value={member.role}
                          options={roleOptions}
                          disabled={team.busyId === member.id}
                          onChange={(role) => team.setRole(member, role as UserRole)}
                        />
                      </RolePick>
                      <ActionMenu
                        label={t('team.actionsFor', { name: member.fullName })}
                        loading={team.busyId === member.id}
                        items={[
                          { id: 'toggle', label: member.isActive ? t('team.turnOff') : t('team.turnOn') },
                          { id: 'remove', label: t('team.removeShort'), danger: true },
                        ]}
                        onPick={(id) =>
                          id === 'remove' ? team.askRemove(member) : team.askToggle(member)
                        }
                      />
                    </RowActions>
                  )}
                </Row>
              )
            })}
          </List>
        </Card>
      )}

      <Card title={t('team.rolesTitle')}>
        <Roles>
          {ASSIGNABLE_ROLES.map((role) => (
            <div key={role}>
              <dt>{t(`team.roles.${role}`)}</dt>
              <dd>{t(`team.roleHints.${role}`)}</dd>
            </div>
          ))}
        </Roles>
      </Card>

      <InviteMemberModal open={team.inviteOpen} onClose={team.closeInvite} />
      <ConfirmDialog
        open={Boolean(team.pendingToggle)}
        title={t('team.turnOffTitle', { name: team.pendingToggle?.fullName ?? '' })}
        message={t('team.turnOffMessage')}
        confirmLabel={t('team.turnOff')}
        loading={team.toggling}
        onClose={team.cancelToggle}
        onConfirm={team.confirmToggle}
      />
      <ConfirmDialog
        open={Boolean(team.pendingRemoval)}
        title={t('team.removeTitle')}
        message={t('team.removeMessage', { name: team.pendingRemoval?.fullName ?? '' })}
        confirmLabel={t('team.removeConfirm')}
        loading={team.removing}
        onClose={team.cancelRemove}
        onConfirm={team.confirmRemove}
      />
    </Page>
  )
}
