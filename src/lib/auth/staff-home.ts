import type { User } from '@/types/auth'

/**
 * Where a signed-in staff member belongs.
 *
 * Owners carry the account: they give a phone number and build the venue. An
 * invited teammate does neither — the owner already vouched for them and already
 * made the venue, so they go straight to the floor. Sending a cook to the setup
 * wizard would let them create a second venue nobody asked for.
 */
export function staffHomePath(
  user: Pick<User, 'phone' | 'approvalStatus' | 'isSuperAdmin' | 'hasRestaurant' | 'role'>,
): string {
  const ownsAccount = user.role === 'OWNER' || user.isSuperAdmin

  if (ownsAccount && !user.phone?.trim()) return '/dashboard/phone'
  if (!user.isSuperAdmin && user.approvalStatus === 'WAITLIST') {
    return '/dashboard/waitlist'
  }
  if (user.hasRestaurant === false) {
    if (user.isSuperAdmin) return '/dashboard/admin'
    // A teammate cannot fix this; the owner has not finished setting up yet.
    return ownsAccount ? '/dashboard/setup' : '/dashboard/access'
  }
  // Whoever runs the place lands on Home — scans, orders and earnings in one
  // screen. Floor staff land on the order list, which is the only screen their
  // shift is actually about.
  return ownsAccount || user.role === 'MANAGER' ? '/dashboard/home' : '/dashboard'
}
