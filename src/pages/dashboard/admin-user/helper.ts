import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'

import { useUserActions } from '@/components/admin/user-dialogs/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useUserPage() {
  const { userId = '' } = useParams()
  const actions = useUserActions()
  const query = useQuery({
    queryKey: queryKeys.adminUser(userId),
    queryFn: () => adminApi.user(userId),
    staleTime: freshFor.admin,
  })
  return { query, actions, detail: query.data ?? null }
}
