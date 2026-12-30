import { useTranslation } from 'react-i18next'

import type { TimelineEntry } from '@/components/global/timeline'
import {
  ACTIVITY_ICON,
  activityTitle,
  activityTone,
  useActivity,
} from '@/components/dashboard/notification-center/helper'
import { timeAgo } from '@/utils/format'

export function useActivityFeed(restaurantId: string) {
  const { t } = useTranslation(['overview', 'shell', 'common'])
  const query = useActivity(restaurantId)
  const entries: TimelineEntry[] = (query.data ?? []).slice(0, 7).map((item) => ({
    id: item.id,
    title: activityTitle(item, t),
    meta: [timeAgo(item.at), item.actorName].filter(Boolean).join(' · '),
    icon: ACTIVITY_ICON[item.kind],
    tone: activityTone(item),
  }))
  return { t, query, entries }
}
