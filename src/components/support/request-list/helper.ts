import { useQuery } from '@tanstack/react-query'

import { supportApi } from '@/lib/api/support'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useRequestList(restaurantId: string) {
  return useQuery({
    queryKey: queryKeys.supportRequests(restaurantId),
    queryFn: () => supportApi.list(restaurantId),
    staleTime: freshFor.live,
    refetchInterval: 60_000,
  })
}
