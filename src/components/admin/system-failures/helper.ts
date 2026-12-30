import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { TFunction } from 'i18next'
import { useTranslation } from 'react-i18next'

import { oneOf, useListParams } from '@/hooks/admin/use-list-params/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { FAILURE_KINDS } from '@/types/admin'
import type { OpsFailure } from '@/types/admin'
import { auditValue, humanise } from '@/utils/admin/audit'

export function failureFacts(failure: OpsFailure, t: TFunction) {
  return Object.entries(failure.context ?? {})
    .filter(([, value]) => value !== null && value !== '')
    .map(([key, value]) => ({ key, label: humanise(key), value: auditValue(value, t) }))
}

export function useSystemFailures() {
  const { t } = useTranslation('admin')
  const list = useListParams()
  const [openId, setOpenId] = useState<string | null>(null)
  const kind = oneOf(list.get('kind'), FAILURE_KINDS)
  const params = { page: list.page, kind }
  const query = useQuery({
    queryKey: queryKeys.adminFailures(params),
    queryFn: () => adminApi.failures(params),
    staleTime: freshFor.admin,
    placeholderData: keepPreviousData,
  })
  return {
    list,
    query,
    failures: query.data?.items ?? [],
    total: query.data?.total ?? 0,
    kind: kind ?? '',
    kinds: [
      { value: '', label: t('system.kind.ALL') },
      ...FAILURE_KINDS.map((value) => ({ value, label: t(`system.kind.${value}`) })),
    ],
    openId,
    toggle: (id: string) => setOpenId((current) => (current === id ? null : id)),
  }
}
