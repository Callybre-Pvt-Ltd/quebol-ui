import { keepPreviousData, useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import { useTranslation } from 'react-i18next'

import { oneOf, useListParams } from '@/hooks/admin/use-list-params/helper'
import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { AuditListParams } from '@/types/admin'
import { AUDIT_ACTIONS } from '@/utils/admin/audit'

const ACTIONS = Object.keys(AUDIT_ACTIONS)
const DAY = 'YYYY-MM-DD'

function readDay(value: string): Dayjs | null {
  if (!value) return null
  const day = dayjs(value)
  return day.isValid() ? day : null
}

export function useAuditPage() {
  const { t } = useTranslation('admin')
  const list = useListParams()
  const action = oneOf(list.get('action'), ACTIONS)
  const from = readDay(list.get('from'))
  const to = readDay(list.get('to'))
  const params: AuditListParams = {
    page: list.page,
    action,
    search: list.settledSearch || undefined,
    dateFrom: from?.format(DAY),
    dateTo: to?.format(DAY),
  }
  const query = useQuery({
    queryKey: queryKeys.adminAuditLogs(params),
    queryFn: () => adminApi.auditLogs(params),
    staleTime: freshFor.admin,
    placeholderData: keepPreviousData,
  })
  const setDay = (key: 'from' | 'to') => (day: Dayjs | null) => list.set(key, day?.format(DAY) ?? '')
  return {
    list,
    query,
    entries: query.data?.items ?? [],
    total: query.data?.total ?? 0,
    action: action ?? '',
    actionOptions: [
      { value: '', label: t('audit.allActions') },
      ...ACTIONS.map((value) => ({ value, label: t(`audit.action.${value}`) })),
    ],
    from,
    to,
    setFrom: setDay('from'),
    setTo: setDay('to'),
    filtered: Boolean(list.search || action || from || to),
  }
}
