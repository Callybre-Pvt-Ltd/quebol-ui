import { useQuery } from '@tanstack/react-query'

import { platformApi } from '@/lib/api/platform'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { PlatformFeatures } from '@/types/platform'

/** Until the answer arrives nothing is hidden. The API refuses a switched-off feature either way. */
const ALL_ON: PlatformFeatures = {
  aiMenuScan: true,
  onlinePayments: true,
  offers: true,
  guestReviews: true,
  waiterCalls: true,
  parcelOrders: true,
}

export function usePlatformStatus() {
  const query = useQuery({
    queryKey: queryKeys.platformStatus,
    queryFn: platformApi.status,
    staleTime: freshFor.ownAction,
  })
  return {
    status: query.data ?? null,
    features: query.data?.features ?? ALL_ON,
  }
}
