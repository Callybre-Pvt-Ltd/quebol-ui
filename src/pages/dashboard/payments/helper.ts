import { useDashboardContext } from '@/hooks/dashboard/context'

/** Payments belong to the venue on screen. The route is gated on the role held there. */
export function usePaymentsPage() {
  const { restaurant } = useDashboardContext()
  return { restaurantId: restaurant?.id ?? '' }
}
