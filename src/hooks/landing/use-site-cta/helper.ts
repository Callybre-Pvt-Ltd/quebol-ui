import { useTranslation } from 'react-i18next'

import { ROUTES } from '@/constants/site'
import { useAuth } from '@/lib/auth/use-auth'

/** The one main action on the public pages, which depends on who is looking. */
export function useSiteCta() {
  const { t } = useTranslation('landing')
  const { isAuthenticated } = useAuth()

  return {
    isAuthenticated,
    // Straight to /dashboard when signed in: StaffGate decides whether that means
    // the order screen, setup or the waitlist.
    cta: isAuthenticated
      ? { to: ROUTES.dashboard, label: t('openDashboard') }
      : { to: ROUTES.register, label: t('getStarted') },
  }
}
