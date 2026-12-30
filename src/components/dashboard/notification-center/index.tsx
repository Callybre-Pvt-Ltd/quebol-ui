import { Bell } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/global/empty-state'
import { IconButton } from '@/components/global/icon-button'
import { LoadError } from '@/components/global/load-error'
import { Popover } from '@/components/global/popover'
import { Skeleton } from '@/components/global/skeleton'
import { Timeline } from '@/components/global/timeline'
import { timeAgo } from '@/utils/format'

import { ACTIVITY_ICON, activityTitle, activityTone, useNotificationCenter } from './helper'
import { Body, Dot, Slot, Title } from './styled'

export function NotificationCenter({ restaurantId }: { restaurantId: string }) {
  const { t } = useTranslation(['shell', 'common'])
  const center = useNotificationCenter(restaurantId)

  return (
    <Popover
      label={t('notifications')}
      width="360px"
      trigger={({ onClick, ...props }) => (
        <Slot>
          <IconButton
            type="button"
            tone="ghost"
            label={
              center.unread > 0 ? t('notificationsUnread', { count: center.unread }) : t('notifications')
            }
            icon={<Bell aria-hidden />}
            onClick={() => {
              onClick()
              center.markSeen()
            }}
            {...props}
          />
          {center.unread > 0 && <Dot aria-hidden />}
        </Slot>
      )}
    >
      {() => (
        <Body>
          <Title>{t('notifications')}</Title>
          {center.query.isLoading && <Skeleton height="120px" />}
          {center.query.isError && <LoadError onRetry={() => void center.query.refetch()} />}
          {center.query.isSuccess && center.items.length === 0 && (
            <EmptyState bare icon={Bell} title={t('activity.empty')} hint={t('activity.emptyHint')} />
          )}
          {center.items.length > 0 && (
            <Timeline
              label={t('notifications')}
              entries={center.items.map((item) => ({
                id: item.id,
                title: activityTitle(item, t),
                meta: [timeAgo(item.at), item.actorName].filter(Boolean).join(' · '),
                icon: ACTIVITY_ICON[item.kind],
                tone: activityTone(item),
              }))}
            />
          )}
        </Body>
      )}
    </Popover>
  )
}
