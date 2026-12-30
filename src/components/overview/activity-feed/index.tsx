import { ButtonLink } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'
import { Timeline } from '@/components/global/timeline'

import { useActivityFeed } from './helper'
import { Quiet } from './styled'

export function ActivityFeed({ restaurantId }: { restaurantId: string }) {
  const { t, query, entries } = useActivityFeed(restaurantId)

  return (
    <Card
      title={t('activity.title')}
      actions={
        <ButtonLink to="/dashboard?status=all" variant="ghost" size="sm">
          {t('activity.all')}
        </ButtonLink>
      }
    >
      {query.isLoading && <Skeleton height="260px" />}
      {query.isError && <LoadError onRetry={() => void query.refetch()} />}
      {query.isSuccess && entries.length === 0 && <Quiet>{t('activity.empty')}</Quiet>}
      {entries.length > 0 && <Timeline label={t('activity.title')} entries={entries} />}
    </Card>
  )
}
