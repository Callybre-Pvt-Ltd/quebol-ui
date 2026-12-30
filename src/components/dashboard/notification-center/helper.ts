import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { TFunction } from 'i18next'
import { BellRing, ReceiptText, Star } from 'lucide-react'

import { analyticsApi } from '@/lib/api/analytics'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { Tone } from '@/styles/theme'
import type { VenueActivity } from '@/types/overview'

const seenKey = (restaurantId: string) => `aahaar.activitySeen.${restaurantId}`

export const ACTIVITY_ICON = {
  ORDER: ReceiptText,
  WAITER_CALL: BellRing,
  REVIEW: Star,
} as const

export function activityTone(entry: VenueActivity): Tone {
  if (entry.kind === 'WAITER_CALL') return 'warning'
  if (entry.kind === 'REVIEW') return 'brand'
  if (entry.status === 'PENDING') return 'warning'
  if (entry.status === 'COMPLETED' || entry.status === 'SERVED') return 'success'
  if (entry.status === 'CANCELLED' || entry.status === 'REJECTED') return 'danger'
  return 'info'
}

export function activityTitle(entry: VenueActivity, t: TFunction): string {
  if (entry.kind === 'WAITER_CALL') {
    return entry.tableNumber
      ? t('shell:activity.waiterTable', { table: entry.tableNumber })
      : t('shell:activity.waiter')
  }
  if (entry.kind === 'REVIEW') return t('shell:activity.review', { rating: entry.rating })
  return t('shell:activity.order', {
    number: entry.orderNumber,
    status: t(`common:status.${entry.status}`).toLowerCase(),
  })
}

export function useActivity(restaurantId: string | undefined, limit = 20) {
  return useQuery({
    queryKey: [...queryKeys.activity(restaurantId ?? ''), limit],
    queryFn: () => analyticsApi.activity(restaurantId!, limit),
    enabled: Boolean(restaurantId),
    staleTime: freshFor.live,
    refetchInterval: 120_000,
  })
}

export function useNotificationCenter(restaurantId: string) {
  const query = useActivity(restaurantId)
  const [seenAt, setSeenAt] = useState(() => localStorage.getItem(seenKey(restaurantId)) ?? '')
  const items = query.data ?? []
  const unread = items.filter((item) => item.at > seenAt).length

  return {
    query,
    items,
    unread,
    markSeen: () => {
      const latest = items[0]?.at
      if (!latest) return
      localStorage.setItem(seenKey(restaurantId), latest)
      setSeenAt(latest)
    },
  }
}
