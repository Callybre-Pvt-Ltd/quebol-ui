import { useTranslation } from 'react-i18next'

import { AuthLayout } from '@/components/auth/auth-layout'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { Button } from '@/components/global/button'
import { Timeline } from '@/components/global/timeline'

import { useWaitlistPage } from './helper'

export function WaitlistPage() {
  const { t } = useTranslation('auth')
  const page = useWaitlistPage()

  return (
    <AuthLayout
      title={t('waitlist.title')}
      hint={t('waitlist.hint')}
      action={<LogoutButton variant="ghost" />}
    >
      <Timeline label={t('waitlist.steps')} entries={page.steps} />
      <Button size="lg" variant="outline" fullWidth loading={page.checking} onClick={page.check}>
        {t('waitlist.check')}
      </Button>
    </AuthLayout>
  )
}
