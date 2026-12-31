import { useEffect, useSyncExternalStore } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { AuthLayout } from '@/components/auth/auth-layout'
import { Button } from '@/components/global/button'
import { RouteLoading } from '@/components/global/route-loading'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { authApi } from '@/lib/api/auth'
import { tokenStore } from '@/lib/auth/token-store'
import { useAuth } from '@/lib/auth/use-auth'
import { impersonationStore } from '@/lib/dashboard/impersonation-store'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { User } from '@/types/auth'

/**
 * Where this person should be, or null if they are already there.
 *
 * The two account-holder chores — giving a phone number and building the venue —
 * belong to the owner alone. An invited teammate skips both: the owner vouched
 * for them and already made the venue, so they land on the floor at once. If the
 * owner has not finished setup, the teammate waits on `/dashboard/access`
 * rather than being handed a wizard that would create a second venue.
 */
function nextPath(user: User, current: string, impersonating: boolean): string | null {
  const onPhone = current === '/dashboard/phone'
  const onWaitlist = current === '/dashboard/waitlist'
  const onSetup = current === '/dashboard/setup'
  const onAdmin = current === '/dashboard/admin' || current.startsWith('/dashboard/admin/')
  const onAccess = current === '/dashboard/access'
  const approved = user.isSuperAdmin || user.approvalStatus !== 'WAITLIST'
  const ownsAccount = user.role === 'OWNER' || user.isSuperAdmin
  const hasPhone = Boolean(user.phone?.trim())

  // Only the account holder is asked for a phone number.
  if (ownsAccount && !hasPhone) return onPhone ? null : '/dashboard/phone'

  if (!approved) return onWaitlist ? null : '/dashboard/waitlist'

  // Nowhere to work yet (unless a super admin is impersonating a venue).
  if (user.hasRestaurant === false) {
    if (user.isSuperAdmin) {
      if (impersonating) {
        if (onPhone || onWaitlist || onSetup || onAccess) return '/dashboard'
        return null
      }
      return onAdmin || onSetup ? null : '/dashboard/admin'
    }
    if (ownsAccount) return onSetup ? null : '/dashboard/setup'
    return onAccess ? null : '/dashboard/access'
  }

  // There is a venue, so none of the holding screens apply any more.
  // A venue just made has a menu to fill, which is also where setup itself goes next.
  if (onSetup) return '/dashboard/menu'
  if (onPhone || onWaitlist || onAccess) return '/dashboard'
  if (onAdmin && !user.isSuperAdmin) return '/dashboard'
  return null
}

export function StaffGate() {
  const { t } = useTranslation('auth')
  const { isAuthenticated, user: cachedUser } = useAuth()
  const location = useLocation()
  const impersonation = useSyncExternalStore(
    impersonationStore.subscribe,
    impersonationStore.getSnapshot,
    impersonationStore.getSnapshot,
  )
  const me = useQuery({
    queryKey: queryKeys.me,
    queryFn: authApi.me,
    enabled: isAuthenticated,
    // Approval is granted by a human, so a timer adds nothing a focus refetch
    // does not already cover when the staff member comes back to the tab.
    staleTime: freshFor.ownAction,
  })

  useEffect(() => {
    if (me.data) tokenStore.setUser(me.data)
  }, [me.data])

  if (isAuthenticated && me.isLoading && !me.data && !cachedUser) {
    return <RouteLoading />
  }

  const current = me.data ?? cachedUser

  if (isAuthenticated && me.isError && !current) {
    return (
      <AuthLayout
        title={t('gate.title')}
        hint={t('gate.hint')}
        action={<LogoutButton variant="ghost" />}
      >
        <Button size="lg" fullWidth loading={me.isFetching} onClick={() => void me.refetch()}>
          {t('gate.retry')}
        </Button>
      </AuthLayout>
    )
  }

  if (!current) return <Outlet />

  const redirect = nextPath(current, location.pathname, Boolean(impersonation))
  if (redirect) return <Navigate to={redirect} replace />
  return <Outlet />
}
