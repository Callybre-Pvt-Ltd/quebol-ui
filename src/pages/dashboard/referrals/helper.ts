import { useRoleAllowed } from '@/components/dashboard/role-gate/helper'
import { useDashboardContext } from '@/hooks/dashboard/context'
import { MANAGE_ROLES } from '@/constants/roles'

/** Referrals belong to the venue on screen, and to the people who run it. */
export function useReferralsPage() {
  const { restaurant } = useDashboardContext()
  const { allowed, pending } = useRoleAllowed(MANAGE_ROLES)
  return { allowed: allowed || pending, restaurantId: restaurant?.id ?? '' }
}
