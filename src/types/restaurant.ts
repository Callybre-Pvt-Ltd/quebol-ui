import type { PublicParcel } from '@/types/parcel'
import type { UserRole } from '@/types/auth'

export interface HoursSlot {
  opens: string
  closes: string
}

export interface DayHours {
  closed: boolean
  /** Mirror the first slot. Read `slots` when it is there. */
  opens: string | null
  closes: string | null
  slots?: HoursSlot[]
}

export type OpeningHours = Record<string, DayHours>

/** What a venue sets about taking orders and what it adds to a bill. */
export interface OrderingConfig {
  cuisine: string | null
  announcement: string | null
  orderingEnabled: boolean
  dineInEnabled: boolean
  orderingPausedNote: string | null
  /** Temporary closure. Ordering reopens by itself once this passes. */
  closedUntil: string | null
  minOrderAmount: number
  taxPercent: number
  taxLabel: string
  serviceChargePercent: number
  defaultPrepMinutes: number | null
}

export type NotAcceptingReason = 'PAUSED' | 'TEMPORARILY_CLOSED' | 'MAINTENANCE'

export interface Restaurant extends OrderingConfig {
  id: string
  tenantId: string
  name: string
  venueKind: 'RESTAURANT' | 'HOTEL' | 'CAFE'
  slug: string
  description: string | null
  logoUrl: string | null
  coverImageUrl: string | null
  phone: string | null
  address: string | null
  currency: string
  timezone: string
  primaryColor: string
  secondaryColor: string
  mapsUrl: string | null
  googleReviewUrl: string | null
  instagramUrl: string | null
  upiVpa: string | null
  upiPayeeName: string | null
  openingHours: OpeningHours | null
  waiterCallEnabled: boolean
  isPureVeg: boolean
  latitude: number | null
  longitude: number | null
  geofenceRadiusMeters: number
  isGeofenceEnabled: boolean
  isActive: boolean
  isPublished: boolean
  /** The signed-in person's role at *this* venue. Null when they hold none. */
  viewerRole: UserRole | null
  /**
   * When this venue's access to the app runs out. Null means no limit.
   *
   * Set by the platform owner, never by the venue. It travels on the response so
   * the dashboard can show the lock-out screen instead of a wall of 403s.
   */
  accessExpiresAt: string | null
  accessNote: string | null
}

export type UnavailableReason = 'NOT_PUBLISHED' | 'SUSPENDED'

export interface PublicRestaurant extends OrderingConfig {
  parcel: PublicParcel | null
  acceptingOrders: boolean
  notAcceptingReason: NotAcceptingReason | null
  id: string
  name: string
  slug: string
  description: string | null
  logoUrl: string | null
  coverImageUrl: string | null
  phone: string | null
  address: string | null
  currency: string
  primaryColor: string
  secondaryColor: string
  mapsUrl: string | null
  googleReviewUrl: string | null
  instagramUrl: string | null
  upiVpa: string | null
  upiPayeeName: string | null
  openingHours: OpeningHours | null
  waiterCallEnabled: boolean
  isPureVeg: boolean
  latitude: number | null
  longitude: number | null
  geofenceRadiusMeters: number
  isGeofenceEnabled: boolean
  isServing: boolean
  unavailableReason: UnavailableReason | null
  referralCode: string | null
  /** The venue has an active Cashfree account, so guests may pay from their phone. */
  onlinePaymentsEnabled: boolean
}

export interface PublishReadiness {
  isComplete: boolean
  isPublished: boolean
  hasLogo: boolean
  hasAddress: boolean
  hasPhone: boolean
  hasCategory: boolean
  hasMenuItem: boolean
  hasTableQr: boolean
  blockers: string[]
}
