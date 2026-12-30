import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { OtpForm } from '@/components/auth/otp-form'
import { RegisterForm } from '@/components/auth/register-form'
import { SignInForm } from '@/components/auth/sign-in-form'
import { GoogleSignInButton } from '@/components/dashboard/google-sign-in'

import { useClerkEmailAuth } from './helper'
import { Divider } from './styled'

export function ClerkPanel({
  isRegister,
  modeSwitch,
}: {
  isRegister: boolean
  /** Left out while a code is being typed, so nobody loses a half-finished sign-up. */
  modeSwitch: ReactNode
}) {
  const { t } = useTranslation('auth')
  const auth = useClerkEmailAuth(isRegister)

  if (auth.step === 'otp') {
    return (
      <OtpForm
        email={auth.pendingEmail}
        code={auth.code}
        error={auth.error}
        busy={auth.busy}
        disabled={!auth.ready}
        onChange={auth.setCode}
        onSubmit={() => void auth.verifyCode()}
        onResend={() => void auth.resendCode()}
        onBack={auth.backToForm}
      />
    )
  }

  return (
    <>
      <GoogleSignInButton
        intent={isRegister ? 'sign-up' : 'sign-in'}
        label={isRegister ? t('google.register') : t('google.signIn')}
      />
      <Divider>{t('google.or')}</Divider>
      {isRegister ? (
        <RegisterForm
          form={auth.registerForm}
          onSubmit={auth.startRegister}
          error={auth.error}
          pending={auth.busy}
          disabled={!auth.ready}
          submitLabel={t('register.sendCode')}
          gmailOnly
        />
      ) : (
        <SignInForm
          form={auth.loginForm}
          onSubmit={auth.startLogin}
          error={auth.error}
          pending={auth.busy}
          disabled={!auth.ready}
        />
      )}
      {modeSwitch}
    </>
  )
}
