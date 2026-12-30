import { useQuery } from '@tanstack/react-query'
import type { TFunction } from 'i18next'

import type { TimelineEntry } from '@/components/global/timeline'
import { ORDER_STATUS_VISUAL } from '@/constants/order-status'
import { ordersApi } from '@/lib/api/orders'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { Order } from '@/types/order'
import { formatDate, formatTime } from '@/utils/format'

export function useOrderDrawer(restaurantId: string, orderId: string | null) {
  return useQuery({
    queryKey: queryKeys.order(orderId ?? ''),
    queryFn: () => ordersApi.getForRestaurant(restaurantId, orderId!),
    enabled: Boolean(restaurantId && orderId),
    staleTime: freshFor.live,
    // The board's live events patch the status; the history only comes from here.
    refetchOnMount: 'always',
  })
}

export function historyEntries(order: Order, t: TFunction): TimelineEntry[] {
  return [...order.statusHistory]
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((entry) => ({
      id: entry.id,
      title: t(`common:status.${entry.newStatus}`),
      body: entry.note ?? undefined,
      meta: `${formatDate(entry.createdAt)}, ${formatTime(entry.createdAt)}`,
      icon: ORDER_STATUS_VISUAL[entry.newStatus].icon,
      tone: ORDER_STATUS_VISUAL[entry.newStatus].tone,
    }))
}
