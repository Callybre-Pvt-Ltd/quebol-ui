import type { UserRole, WaitlistUser } from '@/types/auth'
import type { OrderStatus } from '@/types/order'
import type { PlatformAnnouncement, PlatformFeatures, PlatformStatus } from '@/types/platform'
import type { Restaurant } from '@/types/restaurant'
import type { PlanTier } from '@/types/subscription'
import type { SupportRequest, SupportStatus } from '@/types/support'

export type PlatformRole = 'USER' | 'SUPER_ADMIN'

export interface AdminUser extends WaitlistUser {
  platformRole: PlatformRole
  /** How many venues they can open. `restaurant*` describes the oldest of them. */
  venueCount: number
  restaurantId: string | null
  restaurantName: string | null
  venueKind: Restaurant['venueKind'] | null
}

export interface AdminVenue extends Restaurant {
  ownerId: string | null
  ownerName: string | null
  ownerEmail: string | null
  ownerPhone: string | null
  createdAt: string | null
  plan: PlanTier | null
  subscriptionStatus: string | null
  trialEndsAt: string | null
  currentPeriodEnd: string | null
  accessExpired: boolean
  /** Set once the venue has been retired. Nothing is ever hard deleted. */
  deletedAt: string | null
  ordersLast30: number
}

/** One month of a venue's life — including the months where nothing happened. */
export interface VenueMonthPoint {
  month: string
  label: string
  orders: number
  completedOrders: number
  revenue: number
  activeDays: number
  menuViews: number
  qrScans: number
  reviews: number
  dishesAdded: number
  plan: PlanTier | null
  used: boolean
}

export interface VenueAccessState {
  expiresAt: string | null
  note: string | null
  expired: boolean
  daysLeft: number | null
  unlimited: boolean
}

export interface VenueTeamMember {
  id: string
  fullName: string
  email: string
  role: string
  joinedAt: string | null
  isActive: boolean
}

export interface VenueHistoryTotals {
  orders: number
  completedOrders: number
  revenue: number
  averageOrderValue: number
  activeDays: number
  activeMonths: number
  dormantMonths: number
  monthsSinceJoined: number
  firstOrderAt: string | null
  lastOrderAt: string | null
  daysSinceLastOrder: number | null
  menuItems: number
  categories: number
  offers: number
  qrCodes: number
  teamSize: number
  reviews: number
  averageRating: number | null
  bestMonth: string | null
  bestMonthRevenue: number
}

export interface AdminVenueHistory {
  venue: AdminVenue
  joinedAt: string | null
  access: VenueAccessState
  totals: VenueHistoryTotals
  months: VenueMonthPoint[]
  team: VenueTeamMember[]
}

export interface SetVenueAccessPayload {
  months?: number
  until?: string | null
  note?: string | null
  unlimited?: boolean
}

/** Platform-owner alerts the super admin can silence, one event at a time. */
export type AdminAlertEvent = 'signup' | 'login' | 'invite' | 'trial'

export interface EmailAlertSettings {
  enabled: boolean
  events: AdminAlertEvent[]
  availableEvents: AdminAlertEvent[]
  adminEmail: string
  smtpConfigured: boolean
  environment: string
  portalUrl: string
}

export type VenueStatusFilter = 'ACTIVE' | 'SUSPENDED' | 'UNPUBLISHED' | 'EXPIRED' | 'RETIRED'

export interface VenueListParams {
  page: number
  pageSize?: number
  search?: string
  status?: VenueStatusFilter
  kind?: Restaurant['venueKind']
  sort?: 'newest' | 'name' | 'orders'
}

export interface VenuePayload {
  name: string
  venueKind: Restaurant['venueKind']
  phone: string | null
  address: string | null
}

export interface CreateVenuePayload extends VenuePayload {
  ownerId: string
}

export interface UpdateVenuePayload extends VenuePayload {
  description: string | null
}

export interface AdminVenueMember {
  userId: string
  name: string
  email: string
  role: UserRole
  isActive: boolean
}

export interface AdminVenueConfig
  extends Pick<
    Restaurant,
    | 'orderingEnabled'
    | 'orderingPausedNote'
    | 'closedUntil'
    | 'minOrderAmount'
    | 'taxPercent'
    | 'taxLabel'
    | 'serviceChargePercent'
    | 'defaultPrepMinutes'
    | 'openingHours'
  > {
  onlinePayments: boolean
}

export interface AdminVenueDetail {
  venue: AdminVenue
  members: AdminVenueMember[]
  stats: {
    orders30: number
    revenue30: number
    ordersTotal: number
    menuItems: number
    categories: number
    tables: number
    lastOrderAt: string | null
  }
  config: AdminVenueConfig
}

/** A ticket without the guest who placed it. */
export interface AdminVenueOrder {
  id: string
  orderNumber: number
  status: OrderStatus
  total: number
  tableNumber: string | null
  createdAt: string
  itemCount: number
}

export interface VenueOrderParams {
  page: number
  status?: OrderStatus
}

export interface AdminMenuCategory {
  /** Null for the group of dishes that sit in no category. */
  id: string | null
  name: string
  isActive: boolean
  items: {
    id: string
    name: string
    basePrice: number
    isAvailable: boolean
    isVegetarian: boolean
  }[]
}

export type UserStatusFilter = 'ACTIVE' | 'LOCKED' | 'WAITLIST'

export interface UserListParams {
  page: number
  pageSize?: number
  search?: string
  status?: UserStatusFilter
  platformRole?: PlatformRole
}

export interface UserMembership {
  /** Null when the grant covers every venue of the business. */
  restaurantId: string | null
  restaurantName: string | null
  tenantName: string
  role: UserRole
  isActive: boolean
}

export interface AdminUserDetail {
  user: AdminUser
  memberships: UserMembership[]
  activity: AuditLog[]
}

export interface AuditLog {
  id: string
  actorId: string | null
  actorName: string | null
  actorEmail: string | null
  /** Plain text on purpose: an old row stays readable after an action is renamed. */
  action: string
  targetType: 'VENUE' | 'USER' | 'PLATFORM' | 'SUPPORT'
  targetId: string | null
  targetLabel: string | null
  restaurantId: string | null
  metadata: Record<string, unknown>
  createdAt: string
}

export interface AuditListParams {
  page: number
  pageSize?: number
  action?: string
  restaurantId?: string
  search?: string
  dateFrom?: string
  dateTo?: string
}

export interface AdminOverview {
  rangeDays: number
  venues: {
    total: number
    active: number
    suspended: number
    unpublished: number
    newInRange: number
    newPrevious: number
  }
  users: { total: number; active: number; newInRange: number }
  waitlist: number
  /** Everything not resolved yet, so in-progress requests count too. */
  openSupport: number
  failures24H: number
  orders: { inRange: number; previous: number; today: number }
  /** What venues sold, not what the platform earned. */
  revenue: { inRange: number; previous: number; today: number }
  parcels?: {
    venues: number
    total: number
    inRange: number
    today: number
    revenue: number
    byStatus: { status: OrderStatus; count: number }[]
    topVenues: {
      restaurantId: string
      name: string
      venueKind: Restaurant['venueKind']
      orders: number
      revenue: number
    }[]
  }
  daily: { day: string; orders: number; revenue: number; newVenues: number; parcels?: number }[]
  topVenues: {
    restaurantId: string
    name: string
    venueKind: Restaurant['venueKind']
    orders: number
    revenue: number
  }[]
  recentVenues: {
    restaurantId: string
    name: string
    ownerName: string | null
    createdAt: string
    isPublished: boolean
  }[]
  recentActivity: AuditLog[]
}

export interface AdminSettings extends PlatformStatus {
  openRegistration: boolean
  venueDefaults: { waiterCallEnabled: boolean; geofenceRadiusMeters: number }
}

export interface UpdateAdminSettings {
  openRegistration?: boolean
  maintenanceMode?: boolean
  maintenanceMessage?: string
  /** Null takes the banner down. */
  announcement?: PlatformAnnouncement | null
  features?: Partial<PlatformFeatures>
  venueDefaults?: Partial<AdminSettings['venueDefaults']>
}

export interface SystemCheck {
  key: 'database' | 'cache' | 'email' | 'storage' | 'aiScan' | 'onlinePayments' | 'push'
  status: 'OK' | 'OFF' | 'DOWN'
  detail: string
}

export interface SystemStatus {
  checks: SystemCheck[]
  version: string
  environment: string
}

export const FAILURE_KINDS = ['MENU_SCAN', 'EMAIL', 'PUSH', 'PAYMENT', 'UNHANDLED'] as const
export type FailureKind = (typeof FAILURE_KINDS)[number]

export interface FailureListParams {
  page: number
  kind?: FailureKind
}

export interface OpsFailure {
  id: string
  kind: FailureKind
  message: string
  restaurantId: string | null
  restaurantName: string | null
  createdAt: string
  context: Record<string, unknown>
}

export interface SupportListParams {
  page: number
  status?: SupportStatus
}

export interface AdminSupportRequest extends SupportRequest {
  restaurantId: string
  restaurantName: string
}
