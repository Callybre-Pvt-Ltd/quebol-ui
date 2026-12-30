import { useTranslation } from 'react-i18next'

import { Hint } from '@/components/auth/auth-layout/styled'
import { Button } from '@/components/global/button'
import { Notice } from '@/components/global/notice'
import type { InvitePreview } from '@/types/auth'

import { Role, RoleHint, RoleLabel, RoleName } from './styled'

export interface InviteDecisionProps {
  preview: InvitePreview
  error: string
  accepting: boolean
  switching: boolean
  onSignIn: () => void
  onSwitchAccount: () => void
  onAccept: () => void
}

/** The role on offer, and the one button that fits who is looking at it. */
export function InviteDecision({
  preview,
  error,
  accepting,
  switching,
  onSignIn,
  onSwitchAccount,
  onAccept,
}: InviteDecisionProps) {
  const { t } = useTranslation('auth')
  const { isAuthenticated, emailMatches, invitedEmail, role } = preview

  return (
    <>
      <Role>
        <RoleLabel>{t('invite.roleLabel')}</RoleLabel>
        <RoleName>{t(`invite.roles.${role}`)}</RoleName>
        <RoleHint>{t(`invite.roleHints.${role}`)}</RoleHint>
      </Role>

      {error && <Notice tone="danger">{error}</Notice>}

      {!isAuthenticated && (
        <>
          <Hint>{t('invite.signInFirst', { email: invitedEmail })}</Hint>
          <Button size="lg" fullWidth onClick={onSignIn}>
            {t('invite.signIn')}
          </Button>
        </>
      )}

      {isAuthenticated && !emailMatches && (
        <>
          <Notice tone="warning">{t('invite.wrongAccount', { email: invitedEmail })}</Notice>
          <Button size="lg" variant="outline" fullWidth loading={switching} onClick={onSwitchAccount}>
            {t('invite.switchAccount')}
          </Button>
        </>
      )}

      {isAuthenticated && emailMatches && (
        <Button size="lg" fullWidth loading={accepting} onClick={onAccept}>
          {t('invite.accept')}
        </Button>
      )}
    </>
  )
}
