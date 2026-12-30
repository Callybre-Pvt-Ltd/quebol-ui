import { AuthenticateWithRedirectCallback } from '@clerk/react'
import { useTranslation } from 'react-i18next'
import { Navigate } from 'react-router-dom'

import { RouteLoading } from '@/components/global/route-loading'
import { isClerkEnabled } from '@/lib/auth/clerk'

export function SsoCallbackPage() {
  const { t } = useTranslation('auth')
  if (!isClerkEnabled()) {
    return <Navigate to="/dashboard/login" replace />
  }
  return (
    <>
      <RouteLoading label={t('signIn.finishing')} />
      <AuthenticateWithRedirectCallback
        signInFallbackRedirectUrl="/dashboard"
        signUpFallbackRedirectUrl="/dashboard"
        signInForceRedirectUrl="/dashboard"
        signUpForceRedirectUrl="/dashboard"
      />
    </>
  )
}
