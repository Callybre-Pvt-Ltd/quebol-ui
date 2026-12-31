import type { ListOrdersParams, OrderCountParams } from '@/lib/api/orders'
import type {
  AuditListParams,
  FailureListParams,
  SupportListParams,
  UserListParams,
  VenueListParams,
  VenueOrderParams,
} from '@/types/admin'
import type { ListPaymentsParams } from '@/types/payment'

/** Central query-key factory so invalidation stays consistent. */
export const queryKeys = {
  me: ['me'] as const,
  // Keyed by venue: the same person sees a different team at each one, and a
  // shared key would show them the last venue's roster after switching.
  adminEmailSettings: ['admin', 'email-settings'] as const,
  staff: (restaurantId: string) => ['staff', restaurantId] as const,
  pendingInvites: (restaurantId: string) => ['staff', restaurantId, 'invites'] as const,
  invitePreview: (token: string) => ['invite', token] as const,
  waitlist: ['admin', 'waitlist'] as const,
  platformStatus: ['public', 'platform'] as const,
  supportSession: ['admin', 'support-session'] as const,
  adminOverview: (rangeDays: number) => ['admin', 'overview', rangeDays] as const,
  adminUsers: (params: UserListParams) => ['admin', 'users', params] as const,
  adminUser: (id: string) => ['admin', 'user', id] as const,
  adminVenue: (id: string) => ['admin', 'venue', id] as const,
  adminVenueOrders: (id: string, params: VenueOrderParams) =>
    ['admin', 'venue', id, 'orders', params] as const,
  adminVenueMenu: (id: string) => ['admin', 'venue', id, 'menu'] as const,
  adminAuditLogs: (params: AuditListParams) => ['admin', 'audit-logs', params] as const,
  adminSystem: ['admin', 'system'] as const,
  adminFailures: (params: FailureListParams) => ['admin', 'failures', params] as const,
  adminVenues: (params: VenueListParams) => ['admin', 'venues', params] as const,
  adminSupportRequests: (params: SupportListParams) =>
    ['admin', 'support-requests', params] as const,
  adminSettings: ['admin', 'settings'] as const,
  adminVenueHistory: (restaurantId: string) =>
    ['admin', 'venue-history', restaurantId] as const,
  restaurants: ['restaurants'] as const,
  restaurant: (id: string) => ['restaurants', id] as const,
  supportRequests: (restaurantId: string) => ['support-requests', restaurantId] as const,
  referrals: (restaurantId: string) => ['referrals', restaurantId] as const,
  merchant: (restaurantId: string) => ['payments', restaurantId, 'merchant'] as const,
  payments: (restaurantId: string, params: ListPaymentsParams) =>
    ['payments', restaurantId, 'list', params] as const,
  paymentLists: (restaurantId: string) => ['payments', restaurantId, 'list'] as const,
  paymentState: (orderId: string) => ['order', orderId, 'payment'] as const,
  dashboardMenu: (restaurantId: string) => ['menu', 'dashboard', restaurantId] as const,
  menuImport: (restaurantId: string, jobId: string) =>
    ['menu', 'import', restaurantId, jobId] as const,
  pairingJob: (restaurantId: string, jobId: string) =>
    ['menu', 'pairing', restaurantId, jobId] as const,
  menuScan: (restaurantId: string, jobId: string) =>
    ['menu', 'scan', restaurantId, jobId] as const,
  publicRestaurant: (slug: string) => ['public', 'restaurant', slug] as const,
  publicMenu: (slug: string) => ['public', 'menu', slug] as const,
  customerSession: (id: string) => ['customer-session', id] as const,
  openOrder: (sessionId: string) => ['open-order', sessionId] as const,
  orders: (restaurantId: string, params: ListOrdersParams) =>
    ['orders', restaurantId, params] as const,
  order: (orderId: string) => ['order', orderId] as const,
  orderCounts: (restaurantId: string, params: OrderCountParams) =>
    ['orders', restaurantId, 'counts', params] as const,
  waiterCalls: (restaurantId: string) => ['waiter-calls', restaurantId] as const,
  qr: (restaurantId: string) => ['qr', restaurantId] as const,
  tables: (restaurantId: string) => ['tables', restaurantId] as const,
  activity: (restaurantId: string) => ['activity', restaurantId] as const,
  overview: (restaurantId: string, rangeDays: number) =>
    ['analytics', 'overview', restaurantId, rangeDays] as const,
  reviewQr: (restaurantId: string) => ['qr', 'review', restaurantId] as const,
  reviews: (restaurantId: string, page: number) => ['reviews', restaurantId, page] as const,
  reviewSummary: (restaurantId: string) => ['reviews', 'summary', restaurantId] as const,
  subscription: (restaurantId: string) => ['subscription', restaurantId] as const,
  publishReadiness: (restaurantId: string) =>
    ['publish-readiness', restaurantId] as const,
  offers: (restaurantId: string) => ['offers', restaurantId] as const,
  publicOffers: (slug: string) => ['public', 'offers', slug] as const,
  parcelSettings: (restaurantId: string) => ['parcel-settings', restaurantId] as const,
  parcelQr: (restaurantId: string) => ['qr', 'parcel', restaurantId] as const,
  pickupOptions: (slug: string, basket: string) => ['public', 'pickup', slug, basket] as const,
  quote: (slug: string, basket: string) => ['public', 'quote', slug, basket] as const,
  publicReviewSummary: (slug: string) =>
    ['public', 'reviews', 'summary', slug] as const,
  allUpsells: ['upsells'] as const,
  upsells: (menuItemId: string) => ['upsells', menuItemId] as const,
  publicUpsells: (slug: string, menuItemId: string) =>
    ['public', 'upsells', slug, menuItemId] as const,
  analyticsSummary: (restaurantId: string, rangeDays: number) =>
    ['analytics', 'summary', restaurantId, rangeDays] as const,
  dishPerformance: (restaurantId: string, rangeDays: number) =>
    ['analytics', 'dishes', restaurantId, rangeDays] as const,
}
