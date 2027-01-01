import { lazyPage } from '@/utils/lazy-page'

/** Each screen is its own download, so a guest opening a menu never fetches the dashboard. */
export const LandingPage = lazyPage(() => import('@/pages/landing'), 'LandingPage')
export const PhotoCreditsPage = lazyPage(
  () => import('@/pages/photo-credits'),
  'PhotoCreditsPage',
)
export const PrivacyPage = lazyPage(() => import('@/pages/privacy'), 'PrivacyPage')
export const DataUsePage = lazyPage(() => import('@/pages/data-use'), 'DataUsePage')
export const InvitePage = lazyPage(() => import('@/pages/invite'), 'InvitePage')
export const CustomerLayout = lazyPage(() => import('@/pages/customer/layout'), 'CustomerLayout')
export const WelcomePage = lazyPage(() => import('@/pages/customer/welcome'), 'WelcomePage')
export const CustomerMenuPage = lazyPage(() => import('@/pages/customer/menu'), 'MenuPage')
export const CartPage = lazyPage(() => import('@/pages/customer/cart'), 'CartPage')
export const ReviewPage = lazyPage(() => import('@/pages/customer/review'), 'ReviewPage')
export const OrderTrackingPage = lazyPage(
  () => import('@/pages/customer/order-tracking'),
  'OrderTrackingPage',
)
export const LoginPage = lazyPage(() => import('@/pages/dashboard/login'), 'LoginPage')
export const SsoCallbackPage = lazyPage(() => import('@/pages/dashboard/sso-callback'), 'SsoCallbackPage')
export const PhonePage = lazyPage(() => import('@/pages/dashboard/phone'), 'PhonePage')
export const AccessPage = lazyPage(() => import('@/pages/dashboard/access'), 'AccessPage')
export const WaitlistPage = lazyPage(() => import('@/pages/dashboard/waitlist'), 'WaitlistPage')
export const SetupPage = lazyPage(() => import('@/pages/dashboard/setup'), 'SetupPage')
export const DashboardLayout = lazyPage(() => import('@/pages/dashboard/layout'), 'DashboardLayout')
export const OrdersPage = lazyPage(() => import('@/pages/dashboard/orders'), 'OrdersPage')
export const TablesPage = lazyPage(() => import('@/pages/dashboard/tables'), 'TablesPage')
export const HomePage = lazyPage(() => import('@/pages/dashboard/home'), 'HomePage')
export const MenuManagerPage = lazyPage(() => import('@/pages/dashboard/menu'), 'MenuManagerPage')
export const OffersPage = lazyPage(() => import('@/pages/dashboard/offers'), 'OffersPage')
export const RatingsPage = lazyPage(() => import('@/pages/dashboard/ratings'), 'RatingsPage')
export const TeamPage = lazyPage(() => import('@/pages/dashboard/team'), 'TeamPage')
export const PaymentsPage = lazyPage(() => import('@/pages/dashboard/payments'), 'PaymentsPage')
export const ReferralsPage = lazyPage(() => import('@/pages/dashboard/referrals'), 'ReferralsPage')
export const SettingsPage = lazyPage(() => import('@/pages/dashboard/settings'), 'SettingsPage')
export const HelpPage = lazyPage(() => import('@/pages/dashboard/help'), 'HelpPage')
export const AdminLayout = lazyPage(() => import('@/pages/dashboard/admin-layout'), 'AdminLayout')
export const AdminPage = lazyPage(() => import('@/pages/dashboard/admin'), 'AdminPage')
export const AdminVenuesPage = lazyPage(() => import('@/pages/dashboard/admin-venues'), 'AdminVenuesPage')
export const AdminVenuePage = lazyPage(() => import('@/pages/dashboard/admin-venue'), 'AdminVenuePage')
export const AdminUsersPage = lazyPage(() => import('@/pages/dashboard/admin-users'), 'AdminUsersPage')
export const AdminUserPage = lazyPage(() => import('@/pages/dashboard/admin-user'), 'AdminUserPage')
export const AdminWaitlistPage = lazyPage(
  () => import('@/pages/dashboard/admin-waitlist'),
  'AdminWaitlistPage',
)
export const AdminSupportPage = lazyPage(() => import('@/pages/dashboard/admin-support'), 'AdminSupportPage')
export const AdminAuditPage = lazyPage(() => import('@/pages/dashboard/admin-audit'), 'AdminAuditPage')
export const AdminSystemPage = lazyPage(() => import('@/pages/dashboard/admin-system'), 'AdminSystemPage')
export const AdminSettingsPage = lazyPage(
  () => import('@/pages/dashboard/admin-settings'),
  'AdminSettingsPage',
)

const ROUTE_LOADERS: Record<string, () => Promise<void>> = {
  '/dashboard': () => Promise.all([DashboardLayout.preload(), OrdersPage.preload()]).then(() => undefined),
  '/dashboard/home': () => HomePage.preload(),
  '/dashboard/tables': () => TablesPage.preload(),
  '/dashboard/menu': () => MenuManagerPage.preload(),
  '/dashboard/offers': () => OffersPage.preload(),
  '/dashboard/ratings': () => RatingsPage.preload(),
  '/dashboard/team': () => TeamPage.preload(),
  '/dashboard/payments': () => PaymentsPage.preload(),
  '/dashboard/referrals': () => ReferralsPage.preload(),
  '/dashboard/settings': () => SettingsPage.preload(),
  '/dashboard/help': () => HelpPage.preload(),
  '/dashboard/setup': () => SetupPage.preload(),
  '/dashboard/admin': () => Promise.all([AdminLayout.preload(), AdminPage.preload()]).then(() => undefined),
  '/dashboard/admin/venues': () => AdminVenuesPage.preload(),
  '/dashboard/admin/users': () => AdminUsersPage.preload(),
  '/dashboard/admin/waitlist': () => AdminWaitlistPage.preload(),
  '/dashboard/admin/support': () => AdminSupportPage.preload(),
  '/dashboard/admin/audit': () => AdminAuditPage.preload(),
  '/dashboard/admin/system': () => AdminSystemPage.preload(),
  '/dashboard/admin/settings': () => AdminSettingsPage.preload(),
}

/** Kick off downloading a route's JS chunk ahead of click/navigation. */
export function preloadRoute(path: string): void {
  const base = path.split('?')[0]
  const loader = ROUTE_LOADERS[base]
  if (loader) {
    void loader()
    return
  }
  if (base.startsWith('/dashboard/admin/venues/')) {
    void AdminVenuePage.preload()
  } else if (base.startsWith('/dashboard/admin/users/')) {
    void AdminUserPage.preload()
  }
}

export function preloadAdminRoutes(): void {
  void AdminLayout.preload()
  void AdminPage.preload()
  void AdminVenuesPage.preload()
  void AdminUsersPage.preload()
  void AdminWaitlistPage.preload()
  void AdminSupportPage.preload()
  void AdminAuditPage.preload()
  void AdminSystemPage.preload()
  void AdminSettingsPage.preload()
}

export function preloadVenueRoutes(): void {
  void DashboardLayout.preload()
  void OrdersPage.preload()
  void HomePage.preload()
  void MenuManagerPage.preload()
  void TablesPage.preload()
  void RatingsPage.preload()
}

/** Schedule low-priority background prefetching without blocking the initial paint. */
export function runWhenIdle(task: () => void): () => void {
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
    cancelIdleCallback?: (id: number) => void
  }
  if (typeof win.requestIdleCallback === 'function') {
    const id = win.requestIdleCallback(task, { timeout: 1500 })
    return () => win.cancelIdleCallback?.(id)
  }
  const id = window.setTimeout(task, 350)
  return () => window.clearTimeout(id)
}
