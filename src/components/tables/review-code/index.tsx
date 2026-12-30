import { Card } from '@/components/global/card'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'
import { QrPanel } from '@/components/tables/qr-panel'
import type { Restaurant } from '@/types/restaurant'

import { useReviewCode } from './helper'

export function ReviewCode({ restaurant }: { restaurant: Restaurant }) {
  const { t, query, shown } = useReviewCode(restaurant.id)
  if (!shown) return null

  return (
    <Card title={t('review.title')} hint={t('review.hint')}>
      {query.isLoading && <Skeleton height="148px" />}
      {query.isError && <LoadError onRetry={() => void query.refetch()} />}
      {query.data && <QrPanel code={query.data} venueName={restaurant.name} />}
    </Card>
  )
}
