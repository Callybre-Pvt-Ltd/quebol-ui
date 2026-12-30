import { useTranslation } from 'react-i18next'

import { AuthLayout } from '@/components/auth/auth-layout'
import { SwitchLine, TextButton } from '@/components/auth/auth-layout/styled'
import { ClerkPanel } from '@/components/auth/clerk-panel'
import { PasswordPanel } from '@/components/auth/password-panel'
import { Notice } from '@/components/global/notice'
import { RouteLoading } from '@/components/global/route-loading'

import { useLoginPage } from './helper'

export function LoginPage() {
  const { t } = useTranslation('auth')
  const page = useLoginPage()

  if (page.syncing) return <RouteLoading label={t('signIn.finishing')} />

  const modeSwitch = (
    <SwitchLine>
      {t(`${page.copy}.switchPrompt`)}
      <TextButton type="button" onClick={page.toggleMode}>
        {t(`${page.copy}.switchAction`)}
      </TextButton>
    </SwitchLine>
  )

  return (
    <AuthLayout title={t(`${page.copy}.title`)} hint={t(`${page.copy}.hint`)}>
      {page.sessionReplaced && <Notice tone="warning">{t('signIn.sessionReplaced')}</Notice>}
      {page.clerkOn ? (
        <ClerkPanel key={page.mode} isRegister={page.isRegister} modeSwitch={modeSwitch} />
      ) : (
        <>
          <PasswordPanel isRegister={page.isRegister} />
          {modeSwitch}
        </>
      )}
    </AuthLayout>
  )
}
