import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'

import { adminApi } from '@/lib/api/admin'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

const RANGES = ['7', '30', '90'] as const
type RangeKey = (typeof RANGES)[number]
const RANGE_DAYS = { '7': 7, '30': 30, '90': 90 } as const

/** Where the old one-page console's tabs live now. Bookmarks and emails still use them. */
function movedTo(params: URLSearchParams): string | null {
  const view = params.get('view')
  switch (params.get('tab')) {
    case 'waitlist':
      return '/dashboard/admin/waitlist'
    case 'people':
      if (view === 'waitlist') return '/dashboard/admin/users?status=WAITLIST'
      if (view === 'blocked') return '/dashboard/admin/users?status=LOCKED'
      return '/dashboard/admin/users'
    case 'venues':
      if (view === 'live') return '/dashboard/admin/venues?status=ACTIVE'
      if (view === 'draft') return '/dashboard/admin/venues?status=UNPUBLISHED'
      return '/dashboard/admin/venues'
    default:
      return null
  }
}

export function useOverviewPage() {
  const { t } = useTranslation('admin')
  const [params] = useSearchParams()
  const [range, setRange] = useState<RangeKey>('30')
  const days = RANGE_DAYS[range]
  const redirect = movedTo(params)
  const query = useQuery({
    queryKey: queryKeys.adminOverview(days),
    queryFn: () => adminApi.overview(days),
    enabled: !redirect,
    staleTime: freshFor.admin,
    placeholderData: keepPreviousData,
  })
  return {
    redirect,
    query,
    overview: query.data ?? null,
    range,
    setRange,
    ranges: RANGES.map((value) => ({ value, label: t(`overview.range${value}`) })),
  }
}
