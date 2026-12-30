import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import { Button } from '@/components/global/button'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'

import { usePublishBar } from './helper'
import { Bar, Copy, ErrorText, Hint, Todo } from './styled'

export interface PublishBarProps {
  restaurantId: string
  slug?: string
}

export function PublishBar({ restaurantId, slug }: PublishBarProps) {
  const { t } = useTranslation('menuManager')
  const bar = usePublishBar(restaurantId, slug)

  if (bar.isLoading) return <Skeleton height="72px" />
  if (bar.isError || !bar.readiness) return <LoadError onRetry={bar.retry} />

  const live = bar.readiness.isPublished

  return (
    <Bar>
      <Copy>
        <Badge tone={live ? 'success' : 'warning'} dot>
          {live ? t('publish.live') : t('publish.draft')}
        </Badge>
        <Hint>{live ? t('publish.liveHint') : t('publish.draftHint')}</Hint>
        {bar.blockers.length > 0 && (
          <Todo>
            {t('publish.suggestions', {
              list: bar.blockers.map((key) => t(`publish.blockers.${key}`)).join(', '),
            })}
          </Todo>
        )}
        {bar.error && <ErrorText role="alert">{bar.error}</ErrorText>}
      </Copy>
      <Button
        size="sm"
        variant="outline"
        loading={bar.busy}
        onClick={live ? bar.takeOffline : bar.goLive}
      >
        {live ? t('publish.takeOffline') : t('publish.goLive')}
      </Button>
    </Bar>
  )
}
