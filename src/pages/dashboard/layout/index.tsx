import { Suspense, useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Shield } from 'lucide-react'
import { Navigate, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { AppShell } from '@/components/dashboard/app-shell'
import { KitchenAlert } from '@/components/dashboard/kitchen-alert'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { NoAccess } from '@/components/dashboard/no-access'
import { NotificationCenter } from '@/components/dashboard/notification-center'
import { PlatformNotice } from '@/components/dashboard/platform-notice'
import { ProfileMenu } from '@/components/dashboard/profile-menu'
import { SupportBanner } from '@/components/dashboard/support-banner'
import { VenueSwitcher } from '@/components/dashboard/venue-switcher'
import { Button } from '@/components/global/button'
import { ErrorBoundary } from '@/components/global/error-boundary'
import { Notice } from '@/components/global/notice'
import { OfflineBar } from '@/components/global/offline-bar'
import { PageSkeleton } from '@/components/global/page-skeleton'
import type { DashboardOutlet } from '@/hooks/dashboard/context'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { preloadAdminRoutes, preloadVenueRoutes, runWhenIdle } from '@/routes'

import { useDashboardLayout } from './helper'
import { BannerSlot } from './styled'

export function DashboardLayout() {
  const { t } = useTranslation(['shell', 'dashboard', 'common'])
  const queryClient = useQueryClient()
  const layout = useDashboardLayout()
  const { restaurant, user, impersonation } = layout
  const isSuperAdmin = Boolean(user?.isSuperAdmin)

  useEffect(() => {
    return runWhenIdle(() => {
      preloadVenueRoutes()
      if (isSuperAdmin) {
        preloadAdminRoutes()
        void queryClient.prefetchQuery({
          queryKey: queryKeys.adminOverview(30),
          queryFn: () => adminApi.overview(30),
          staleTime: freshFor.admin,
        })
      }
    })
  }, [isSuperAdmin, queryClient])

  if (layout.sendToPlatform) return <Navigate to="/dashboard/admin" replace />

  const context: DashboardOutlet = {
    restaurant,
    venueLoading: layout.venueLoading,
    venueError: layout.venueError,
    refetchVenue: () => {
      void layout.refetch()
    },
  }

  const switcher = restaurant && (
    <VenueSwitcher
      restaurants={layout.venueOptions}
      current={restaurant}
      impersonating={Boolean(impersonation)}
      onSelect={layout.switchVenue}
    />
  )

  const platformSwitch = user?.isSuperAdmin
    ? { to: '/dashboard/admin', label: t('openPlatform'), icon: Shield }
    : undefined

  return (
    <AppShell
      brand={layout.brand}
      groups={layout.groups}
      mobileItems={layout.mobileItems}
      mobileTitle={restaurant?.name ?? t('common:appName')}
      sidebarHead={switcher}
      switchLink={platformSwitch}
      moreHead={layout.venueOptions.length > 1 ? switcher : null}
      moreFoot={<LogoutButton fullWidth />}
      palette={layout.palette}
      topActions={
        <>
          {restaurant && !layout.locked && (
            <NotificationCenter key={restaurant.id} restaurantId={restaurant.id} />
          )}
          {user && (
            <ProfileMenu
              user={user}
              roleLabel={layout.venueRole ? t(`dashboard:team.roles.${layout.venueRole}`) : null}
              links={platformSwitch ? [platformSwitch] : []}
            />
          )}
        </>
      }
      banner={
        <>
          {impersonation && (
            <SupportBanner
              session={impersonation}
              leaving={layout.leavingSupport}
              onExit={layout.exitImpersonation}
            />
          )}
          <OfflineBar />
          <PlatformNotice />
          {layout.venueError && (
            <BannerSlot>
              <Notice
                tone="danger"
                action={
                  <Button variant="outline" size="sm" onClick={() => void layout.refetch()}>
                    {t('dashboard:gate.retry')}
                  </Button>
                }
              >
                {t('dashboard:gate.venueLoadFailed')}
              </Notice>
            </BannerSlot>
          )}
        </>
      }
    >
      <KitchenAlert restaurantId={layout.locked ? undefined : restaurant?.id} />
      {layout.locked && restaurant ? (
        <NoAccess restaurant={restaurant} />
      ) : (
        /* Scoped to the page, not the shell: a screen that throws still leaves
           the nav, the venue switcher and the way out on screen. */
        <ErrorBoundary area="dashboard.page">
          <Suspense fallback={<PageSkeleton cards={3} />}>
            <Outlet context={context} />
          </Suspense>
        </ErrorBoundary>
      )}
    </AppShell>
  )
}
