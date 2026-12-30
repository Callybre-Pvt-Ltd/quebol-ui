import { useTranslation } from 'react-i18next'

import type { TimelineEntry } from '@/components/global/timeline'
import { ORDER_STATUS_VISUAL } from '@/constants/order-status'
import type { Order } from '@/types/order'
import { isDead, orderProgress } from '@/utils/customer/order-progress'

function clock(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })
}

export function useOrderTimeline(order: Order): { label: string; entries: TimelineEntry[] } {
  const { t } = useTranslation('guest')
  return {
    label: t('track.timeline'),
    entries: orderProgress(order).map(({ status, state, at }) => ({
      id: status,
      title: t(`track.steps.${status}`),
      meta: at ? clock(at) : undefined,
      icon: state === 'upcoming' ? undefined : ORDER_STATUS_VISUAL[status].icon,
      tone:
        state === 'upcoming' ? 'neutral' : isDead(status) ? 'danger' : state === 'done' ? 'success' : 'info',
    })),
  }
}
