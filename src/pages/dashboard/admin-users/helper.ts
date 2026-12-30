import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useUserActions } from '@/components/admin/user-dialogs/helper'
import { oneOf, useListParams } from '@/hooks/admin/use-list-params/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { UserListParams } from '@/types/admin'

const STATUSES = ['ACTIVE', 'WAITLIST', 'LOCKED'] as const
const ROLES = ['USER', 'SUPER_ADMIN'] as const

export function useUsersPage() {
  const { t } = useTranslation('admin')
  const list = useListParams()
  const actions = useUserActions()
  const status = oneOf(list.get('status'), STATUSES)
  const platformRole = oneOf(list.get('role'), ROLES)
  const params: UserListParams = {
    page: list.page,
    search: list.settledSearch || undefined,
    status,
    platformRole,
  }
  const query = useQuery({
    queryKey: queryKeys.adminUsers(params),
    queryFn: () => adminApi.users(params),
    staleTime: freshFor.admin,
    placeholderData: keepPreviousData,
  })

  return {
    list,
    actions,
    query,
    users: query.data?.items ?? [],
    total: query.data?.total ?? 0,
    status: status ?? '',
    platformRole: platformRole ?? '',
    statusOptions: [
      { value: '', label: t('users.allStatuses') },
      ...STATUSES.map((value) => ({ value, label: t(`users.status.${value}`) })),
    ],
    roleOptions: [
      { value: '', label: t('users.allRoles') },
      ...ROLES.map((value) => ({ value, label: t(`platformRole.${value}`) })),
    ],
    filtered: Boolean(list.search || status || platformRole),
  }
}
