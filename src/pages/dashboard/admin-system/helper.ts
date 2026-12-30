import { useQuery } from '@tanstack/react-query'

import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useSystemPage() {
  return useQuery({
    queryKey: queryKeys.adminSystem,
    queryFn: adminApi.system,
    staleTime: freshFor.admin,
  })
}
