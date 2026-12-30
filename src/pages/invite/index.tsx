import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AuthLayout } from '@/components/auth/auth-layout'
import { InviteDecision } from '@/components/auth/invite-decision'
import { Button } from '@/components/global/button'
import { Skeleton } from '@/components/global/skeleton'

import { useInvitePage } from './helper'
import { Tick, VenueLogo } from './styled'

/**
 * The screen an invitation link opens.
 *
 * Three states, in the order somebody meets them: what this invitation is (shown
 * before any sign-in), the decision, and the confirmation. Signing in happens in
 * the middle and returns here, so accepting stays one tap.
 */
export function InvitePage() {
  const { t } = useTranslation('auth')
  const page = useInvitePage()

  if (page.accepted) {
    return (
      <AuthLayout
        lead={
          <Tick aria-hidden>
            <Check />
          </Tick>
        }
        title={t('invite.successTitle', { venue: page.accepted.venueName })}
        hint={t('invite.successBody', { role: t(`invite.roles.${page.accepted.role}`) })}
      >
        <Button size="lg" fullWidth onClick={page.goDashboard}>
          {t('invite.openDashboard')}
        </Button>
      </AuthLayout>
    )
  }

  if (page.loadError) {
    return (
      <AuthLayout title={t('invite.deadTitle')} hint={page.loadError}>
        <Button size="lg" variant="outline" fullWidth onClick={page.dismiss}>
          {t('invite.leave')}
        </Button>
      </AuthLayout>
    )
  }

  if (!page.preview) {
    return (
      <AuthLayout title={t('invite.loading')}>
        <Skeleton height="64px" />
        <Skeleton height="50px" />
      </AuthLayout>
    )
  }

  const { preview } = page
  return (
    <AuthLayout
      lead={preview.venueLogoUrl && <VenueLogo src={preview.venueLogoUrl} alt="" width={56} height={56} />}
      title={t('invite.title', { venue: preview.venueName })}
      hint={t(preview.invitedByEmail ? 'invite.bodyFrom' : 'invite.body', {
        inviter: preview.invitedByEmail,
        venue: preview.venueName,
      })}
    >
      <InviteDecision
        preview={preview}
        error={page.acceptError}
        accepting={page.accepting}
        switching={page.switching}
        onSignIn={page.signIn}
        onSwitchAccount={page.switchAccount}
        onAccept={page.accept}
      />
    </AuthLayout>
  )
}
