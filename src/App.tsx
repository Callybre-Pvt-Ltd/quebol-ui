import { Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'

import { RoleGate } from '@/components/dashboard/role-gate'
import { StaffGate } from '@/components/dashboard/staff-gate'
import { ErrorBoundary } from '@/components/global/error-boundary'
import { InstallHint } from '@/components/global/install-hint'
import { PrivacyNotice } from '@/components/global/privacy-notice'
import { ProtectedRoute } from '@/components/global/protected-route'
import { RouteLoading } from '@/components/global/route-loading'
import { Toaster } from '@/components/global/toaster'
import { FLOOR_ROLES, MANAGE_ROLES } from '@/constants/roles'
import {
  AccessPage,
  AdminAuditPage,
  AdminLayout,
  AdminPage,
  AdminSettingsPage,
  AdminSupportPage,
  AdminSystemPage,
  AdminUserPage,
  AdminUsersPage,
  AdminVenuePage,
  AdminVenuesPage,
  AdminWaitlistPage,
  CartPage,
  CustomerLayout,
  CustomerMenuPage,
  DashboardLayout,
  DataUsePage,
  HelpPage,
  HomePage,
  InvitePage,
  LandingPage,
  LoginPage,
  MenuManagerPage,
  OffersPage,
  OrderTrackingPage,
  OrdersPage,
  PaymentsPage,
  PhonePage,
  PhotoCreditsPage,
  PrivacyPage,
  RatingsPage,
  ReferralsPage,
  ReviewPage,
  SettingsPage,
  SetupPage,
  SsoCallbackPage,
  TablesPage,
  TeamPage,
  WaitlistPage,
  WelcomePage,
} from '@/routes'

const TABLE_ROLES = FLOOR_ROLES.filter((role) => role !== 'KITCHEN')

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelectorAll('[data-scroll-root]').forEach((node) => {
      if (node instanceof HTMLElement) {
        node.scrollTo({ top: 0, left: 0 })
      }
    })
  }, [pathname])

  return null
}

export function App() {
  return (
    <ErrorBoundary area="app">
      <ScrollToTop />
      <InstallHint />
      <PrivacyNotice />
      <Toaster />
      <Suspense fallback={<RouteLoading />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/photo-credits" element={<PhotoCreditsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          {/* Route stays /cookies — that is the link people are given. Only the
              folder is named otherwise, so the dev server's module URL for it is not
              something an ad blocker recognises. */}
          <Route path="/cookies" element={<DataUsePage />} />

          <Route path="/r/:slug" element={<CustomerLayout />}>
            <Route index element={<WelcomePage />} />
            <Route path="menu" element={<CustomerMenuPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="review" element={<ReviewPage />} />
            <Route path="track/:orderId" element={<OrderTrackingPage />} />
          </Route>

          <Route path="/invite/:token" element={<InvitePage />} />
          <Route path="/dashboard/login" element={<LoginPage />} />
          <Route path="/dashboard/sso-callback" element={<SsoCallbackPage />} />

          <Route
            element={
              <ProtectedRoute>
                <StaffGate />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard/phone" element={<PhonePage />} />
            <Route path="/dashboard/access" element={<AccessPage />} />
            <Route path="/dashboard/waitlist" element={<WaitlistPage />} />
            <Route path="/dashboard/setup" element={<SetupPage />} />

            {/* Quebol's own console. The API checks the platform role on every call. */}
            <Route path="/dashboard/admin" element={<AdminLayout />}>
              <Route index element={<AdminPage />} />
              <Route path="venues" element={<AdminVenuesPage />} />
              <Route path="venues/:venueId" element={<AdminVenuePage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="users/:userId" element={<AdminUserPage />} />
              <Route path="waitlist" element={<AdminWaitlistPage />} />
              <Route path="support" element={<AdminSupportPage />} />
              <Route path="audit" element={<AdminAuditPage />} />
              <Route path="system" element={<AdminSystemPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>
              {/* Everybody who works a shift here. */}
              <Route index element={<OrdersPage />} />
              <Route path="ratings" element={<RatingsPage />} />
              <Route path="orders" element={<Navigate to="/dashboard" replace />} />
              <Route element={<RoleGate roles={TABLE_ROLES} />}>
                <Route path="tables" element={<TablesPage />} />
              </Route>
              {/* Running the venue, not working it. Gated on the role held *here*. */}
              <Route element={<RoleGate roles={MANAGE_ROLES} />}>
                <Route path="home" element={<HomePage />} />
                <Route path="menu" element={<MenuManagerPage />} />
                <Route path="offers" element={<OffersPage />} />
                <Route path="team" element={<TeamPage />} />
                <Route path="payments" element={<PaymentsPage />} />
                <Route path="referrals" element={<ReferralsPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="help" element={<HelpPage />} />
                {/* Old addresses that are still in bookmarks and installed shortcuts. */}
                <Route path="qr" element={<Navigate to="/dashboard/tables" replace />} />
                <Route path="insights" element={<Navigate to="/dashboard/home" replace />} />
                <Route path="plan" element={<Navigate to="/dashboard/settings" replace />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
