import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { FormField, TextField } from '@/components/global/field'
import { Modal } from '@/components/global/modal'
import { Notice } from '@/components/global/notice'

import { INVITABLE_ROLES, useInviteMember } from './helper'
import { Fields, RoleCard, RoleGrid, RoleHint, RoleName } from './styled'

interface InviteMemberModalProps {
  open: boolean
  onClose: () => void
}

/**
 * Invite by email and role.
 *
 * Roles are cards with a one-line description rather than a dropdown of bare
 * labels: an owner picking "Reception" for the first time should not have to
 * guess what that person will be able to see.
 */
export function InviteMemberModal({ open, onClose }: InviteMemberModalProps) {
  const { t } = useTranslation('dashboard')
  const invite = useInviteMember(onClose)

  const dismiss = () => {
    invite.reset()
    onClose()
  }

  return (
    <Modal
      open={open}
      size="sm"
      title={t('team.inviteTitle')}
      description={t('team.inviteLead')}
      busy={invite.sending}
      onClose={dismiss}
      onSubmit={(event) => {
        event.preventDefault()
        invite.submit()
      }}
      footer={
        <>
          <Button type="button" variant="outline" onClick={dismiss} disabled={invite.sending}>
            {t('team.cancel')}
          </Button>
          <Button type="submit" loading={invite.sending}>
            {t('team.sendInvite')}
          </Button>
        </>
      }
    >
      <Fields>
        {invite.serverError && <Notice tone="danger">{invite.serverError}</Notice>}

        <TextField
          label={t('team.fields.email')}
          type="email"
          inputMode="email"
          autoComplete="off"
          autoCapitalize="none"
          placeholder={t('team.fields.emailPlaceholder')}
          value={invite.form.email}
          error={invite.emailError}
          onChange={(event) => invite.setField('email', event.target.value)}
        />

        <TextField
          label={t('team.fields.name')}
          autoComplete="off"
          placeholder={t('team.fields.namePlaceholder')}
          value={invite.form.fullName}
          error={invite.nameError}
          onChange={(event) => invite.setField('fullName', event.target.value)}
        />

        <FormField label={t('team.fields.role')}>
          <RoleGrid role="radiogroup" aria-label={t('team.fields.role')}>
            {INVITABLE_ROLES.map((role) => (
              <RoleCard
                key={role}
                type="button"
                role="radio"
                aria-checked={invite.form.role === role}
                $active={invite.form.role === role}
                onClick={() => invite.setField('role', role)}
              >
                <RoleName>{t(`team.roles.${role}`)}</RoleName>
                <RoleHint>{t(`team.roleHints.${role}`)}</RoleHint>
              </RoleCard>
            ))}
          </RoleGrid>
        </FormField>
      </Fields>
    </Modal>
  )
}
