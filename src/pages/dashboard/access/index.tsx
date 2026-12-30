import { useTranslation } from 'react-i18next'

import { AuthLayout } from '@/components/auth/auth-layout'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { Button } from '@/components/global/button'

import { useAccessWait } from './helper'

/** Signed in as a teammate, but the owner has not set the venue up yet. */
export function AccessPage() {
  const { t } = useTranslation('auth')
  const wait = useAccessWait()

  return (
    <AuthLayout
      title={t('access.title')}
      hint={t('access.hint', { email: wait.email })}
      action={<LogoutButton variant="ghost" />}
    >
      <Button size="lg" variant="outline" fullWidth loading={wait.checking} onClick={wait.recheck}>
        {t('access.recheck')}
      </Button>
    </AuthLayout>
  )
}
