export interface PlatformFeatures {
  aiMenuScan: boolean
  onlinePayments: boolean
  offers: boolean
  guestReviews: boolean
  waiterCalls: boolean
  parcelOrders: boolean
}

export interface PlatformAnnouncement {
  text: string
  tone: 'INFO' | 'WARNING'
}

export interface PlatformStatus {
  maintenanceMode: boolean
  maintenanceMessage: string
  announcement: PlatformAnnouncement | null
  features: PlatformFeatures
}

/** A super admin's time-boxed, logged way into one venue. */
export interface SupportSession {
  id: string
  restaurantId: string
  restaurantName: string
  reason: string
  startedAt: string
  expiresAt: string
}
