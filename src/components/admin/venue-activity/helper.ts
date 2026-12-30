import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useVenueActivity(restaurantId: string) {
  const [page, setPage] = useState(1)
  const params = { page, restaurantId }
  const query = useQuery({
    queryKey: queryKeys.adminAuditLogs(params),
    queryFn: () => adminApi.auditLogs(params),
    staleTime: freshFor.admin,
    placeholderData: keepPreviousData,
  })
  return { query, page, setPage, entries: query.data?.items ?? [], total: query.data?.total ?? 0 }
}
