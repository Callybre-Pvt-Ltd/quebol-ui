import { useDashboardContext } from '@/hooks/dashboard/context'
import { useAuth } from '@/lib/auth/use-auth'
import type { UserRole } from '@/types/auth'

/**
 * The role the signed-in person holds *at the venue currently on screen*.
 *
 * `user.role` is the role they signed up with. It follows them everywhere, which
 * makes it the wrong answer the moment somebody belongs to two venues: an owner
 * of one cafe who was invited to another as a cook would otherwise carry owner
 * powers into a kitchen that never granted them.
 *
 * Falls back to `user.role` only while the venue is still loading, and only for
 * a super admin — for everybody else "no venue yet" means "no role yet".
 */
export function useVenueRole(): UserRole | null {
  const { restaurant } = useDashboardContext()
  const { user } = useAuth()
  if (restaurant?.viewerRole) return restaurant.viewerRole
  if (user?.isSuperAdmin) return 'OWNER'
  return null
}

export function useRoleAllowed(roles: ReadonlyArray<UserRole>): {
  allowed: boolean
  pending: boolean
} {
  const { venueLoading } = useDashboardContext()
  const role = useVenueRole()
  // Wait only while the venue is genuinely in flight — redirecting before it
  // arrives would bounce people off a screen they are allowed to see. Once the
  // load has finished with no venue, send them on: a permanent skeleton is a
  // worse answer than the Orders screen, which explains what is missing.
  return { allowed: role !== null && roles.includes(role), pending: venueLoading }
}
