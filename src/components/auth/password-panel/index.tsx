import { useTranslation } from 'react-i18next'

import { RegisterForm } from '@/components/auth/register-form'
import { SignInForm } from '@/components/auth/sign-in-form'

import { usePasswordAuth } from './helper'

export function PasswordPanel({ isRegister }: { isRegister: boolean }) {
  const { t } = useTranslation('auth')
  const auth = usePasswordAuth()

  return isRegister ? (
    <RegisterForm
      form={auth.registerForm}
      onSubmit={auth.onRegister}
      error={auth.registerFailed ? auth.registerError || t('register.failed') : ''}
      pending={auth.registerPending}
      submitLabel={t('register.submit')}
    />
  ) : (
    <SignInForm
      form={auth.loginForm}
      onSubmit={auth.onLogin}
      error={auth.loginFailed ? auth.loginError || t('signIn.failed') : ''}
      pending={auth.loginPending}
    />
  )
}
