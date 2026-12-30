import type { Tone } from '@/styles/theme'
import type { AdminUser, AdminVenue, UserStatusFilter, VenueStatusFilter } from '@/types/admin'
import type { SupportStatus } from '@/types/support'

/** The most serious thing true of a venue, in the same order the API filters by. */
export function venueStatus(venue: AdminVenue): VenueStatusFilter {
  if (venue.deletedAt) return 'RETIRED'
  if (!venue.isActive) return 'SUSPENDED'
  if (venue.accessExpired) return 'EXPIRED'
  if (!venue.isPublished) return 'UNPUBLISHED'
  return 'ACTIVE'
}

export const VENUE_STATUS_TONE: Record<VenueStatusFilter, Tone> = {
  ACTIVE: 'success',
  SUSPENDED: 'danger',
  UNPUBLISHED: 'neutral',
  EXPIRED: 'warning',
  RETIRED: 'neutral',
}

export function userStatus(
  user: Pick<AdminUser, 'isActive' | 'isSuperAdmin' | 'approvalStatus'>,
): UserStatusFilter {
  if (!user.isActive) return 'LOCKED'
  if (!user.isSuperAdmin && user.approvalStatus === 'WAITLIST') return 'WAITLIST'
  return 'ACTIVE'
}

export const USER_STATUS_TONE: Record<UserStatusFilter, Tone> = {
  ACTIVE: 'success',
  LOCKED: 'danger',
  WAITLIST: 'warning',
}

export const SUPPORT_STATUS_TONE: Record<SupportStatus, Tone> = {
  OPEN: 'warning',
  IN_PROGRESS: 'info',
  RESOLVED: 'success',
}
