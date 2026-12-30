import { Suspense, useEffect } from 'react'
import { Store } from 'lucide-react'
import { Navigate, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { OpenSession } from '@/components/admin/open-session'
import { AppShell } from '@/components/dashboard/app-shell'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { ProfileMenu } from '@/components/dashboard/profile-menu'
import { ErrorBoundary } from '@/components/global/error-boundary'
import { OfflineBar } from '@/components/global/offline-bar'
import { PageSkeleton } from '@/components/global/page-skeleton'
import { preloadAdminRoutes, preloadVenueRoutes, runWhenIdle } from '@/routes'

import { useAdminLayout } from './helper'
import { ConsoleCard, ConsoleMeta, ConsoleName } from './styled'

/** Quebol's own console. Shares the venue dashboard's light chrome. */
export function AdminLayout() {
  const { t } = useTranslation(['shell', 'common'])
  const layout = useAdminLayout()

  useEffect(() => {
    if (!layout.allowed) return
    return runWhenIdle(() => {
      preloadAdminRoutes()
      if (layout.ownsVenue) preloadVenueRoutes()
    })
  }, [layout.allowed, layout.ownsVenue])

  if (!layout.allowed) return <Navigate to="/dashboard" replace />

  const switchLink = layout.ownsVenue
    ? { to: '/dashboard', label: t('openVenue'), icon: Store }
    : { to: '/dashboard/setup', label: t('setupVenue'), icon: Store }

  return (
    <AppShell
      homeTo="/dashboard/admin"
      groups={layout.groups}
      mobileItems={layout.mobileItems}
      mobileTitle={t('platformName')}
      sidebarHead={
        <ConsoleCard>
          <ConsoleName>{t('platformName')}</ConsoleName>
          <ConsoleMeta>{t('platformSubtitle')}</ConsoleMeta>
        </ConsoleCard>
      }
      switchLink={switchLink}
      moreFoot={<LogoutButton fullWidth />}
      palette={layout.palette}
      topActions={
        layout.user && (
          <ProfileMenu
            user={layout.user}
            roleLabel={t('platformSubtitle')}
            links={[switchLink]}
          />
        )
      }
      banner={
        <>
          <OfflineBar />
          <OpenSession />
        </>
      }
    >
      <ErrorBoundary area="admin.page">
        <Suspense fallback={<PageSkeleton cards={3} />}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
    </AppShell>
  )
}
