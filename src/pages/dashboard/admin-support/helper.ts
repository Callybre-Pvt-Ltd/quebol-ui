import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { oneOf, useListParams } from '@/hooks/admin/use-list-params/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { AdminSupportRequest } from '@/types/admin'
import { SUPPORT_STATUSES } from '@/types/support'

export function useSupportPage() {
  const { t } = useTranslation('admin')
  const list = useListParams()
  // The request itself, not its id: a reply can move it out of the list being shown.
  const [open, setOpen] = useState<AdminSupportRequest | null>(null)
  const status = oneOf(list.get('status'), SUPPORT_STATUSES)
  const params = { page: list.page, status }
  const query = useQuery({
    queryKey: queryKeys.adminSupportRequests(params),
    queryFn: () => adminApi.supportRequests(params),
    staleTime: freshFor.admin,
    refetchInterval: 60_000,
    placeholderData: keepPreviousData,
  })
  return {
    list,
    query,
    requests: query.data?.items ?? [],
    total: query.data?.total ?? 0,
    status: status ?? 'ALL',
    setStatus: (value: string) => list.set('status', value === 'ALL' ? '' : value),
    statusOptions: [
      { value: 'ALL', label: t('support.all') },
      ...SUPPORT_STATUSES.map((value) => ({
        value: value as string,
        label: t(`support.status.${value}`),
      })),
    ],
    open,
    setOpen,
    close: () => setOpen(null),
  }
}
