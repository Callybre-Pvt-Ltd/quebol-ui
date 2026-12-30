import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { useDebounced } from '@/hooks/global/use-debounced/helper'
import { adminApi } from '@/lib/api/admin'
import { queryKeys } from '@/lib/query/keys'
import type { UserListParams } from '@/types/admin'

export function useOwnerPicker() {
  const [search, setSearch] = useState('')
  const term = useDebounced(search.trim())
  const params: UserListParams = { page: 1, pageSize: 20, search: term, status: 'ACTIVE' }
  const query = useQuery({
    queryKey: queryKeys.adminUsers(params),
    queryFn: () => adminApi.users(params),
    enabled: term.length > 0,
    placeholderData: keepPreviousData,
  })
  return {
    search,
    setSearch,
    term,
    loading: query.isLoading,
    failed: query.isError,
    // Somebody on a team has no business of their own to put a venue in.
    owners: term ? (query.data?.items ?? []).filter((user) => user.role === 'OWNER').slice(0, 6) : [],
  }
}
