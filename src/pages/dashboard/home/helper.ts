import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useNow } from '@/hooks/global/use-now/helper'
import { analyticsApi } from '@/lib/api/analytics'
import { toast } from '@/lib/notify/toast'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { Restaurant } from '@/types/restaurant'
import { downloadBlob } from '@/utils/download'

const RANGES = ['1', '7', '30', '90', '365'] as const
export type RangeValue = (typeof RANGES)[number]

export function useHomePage(restaurant: Restaurant) {
  const { t } = useTranslation('overview')
  const [range, setRange] = useState<RangeValue>('7')
  const now = useNow(60_000)
  const rangeDays = Number(range)

  const overview = useQuery({
    queryKey: queryKeys.overview(restaurant.id, rangeDays),
    queryFn: () => analyticsApi.overview(restaurant.id, rangeDays),
    staleTime: freshFor.live,
    refetchInterval: 60_000,
    placeholderData: (previous, query) =>
      query?.queryKey[2] === restaurant.id ? previous : undefined,
  })

  const download = useMutation({
    mutationFn: (kind: 'orders' | 'items') => analyticsApi.exportCsv(restaurant.id, kind, rangeDays),
    onSuccess: (blob, kind) => {
      downloadBlob(blob, `${restaurant.slug}-${kind}-${rangeDays}d.csv`)
      toast.success(t('exported'))
    },
    onError: () => toast.error(t('exportFailed')),
  })

  const closedUntil =
    restaurant.closedUntil && new Date(restaurant.closedUntil).getTime() > now
      ? new Date(restaurant.closedUntil).toLocaleString('en-IN', {
          day: 'numeric',
          month: 'short',
          hour: 'numeric',
          minute: '2-digit',
        })
      : null

  return {
    range,
    setRange,
    rangeDays,
    rangeOptions: RANGES.map((value) => ({ value, label: t(`range.d${value}`) })),
    overview,
    data: overview.data,
    exportFile: (kind: 'orders' | 'items') => download.mutate(kind),
    exporting: download.isPending,
    stopped: !restaurant.orderingEnabled || closedUntil !== null,
    closedUntil,
  }
}
