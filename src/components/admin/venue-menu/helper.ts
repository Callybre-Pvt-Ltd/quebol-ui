import { useQuery } from '@tanstack/react-query'

import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useVenueMenu(venueId: string) {
  const query = useQuery({
    queryKey: queryKeys.adminVenueMenu(venueId),
    queryFn: () => adminApi.venueMenu(venueId),
    staleTime: freshFor.admin,
  })
  const categories = query.data?.categories ?? []
  return {
    query,
    categories,
    empty: categories.every((category) => category.items.length === 0),
  }
}
