import { Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { RatingSummary } from '@/components/dashboard/rating-summary'
import { ReviewCard } from '@/components/dashboard/review-card'
import { EmptyState } from '@/components/global/empty-state'
import { LoadError } from '@/components/global/load-error'
import { PaginationBar } from '@/components/global/pagination-bar'
import { Skeleton } from '@/components/global/skeleton'

import { useReviewsPanel } from './helper'
import { List, Stack } from './styled'

export function ReviewsPanel({ restaurantId }: { restaurantId: string }) {
  const { t } = useTranslation('menuManager')
  const panel = useReviewsPanel(restaurantId)

  if (panel.isError) return <LoadError onRetry={panel.retry} />
  if (panel.isLoading || !panel.summary) {
    return (
      <Stack>
        <Skeleton height="180px" />
        <Skeleton height="280px" />
      </Stack>
    )
  }
  if (panel.total === 0) {
    return <EmptyState icon={Star} title={t('review.empty')} hint={t('review.emptyHint')} />
  }
  return (
    <Stack>
      <RatingSummary summary={panel.summary} />
      <List>
        {panel.reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </List>
      <PaginationBar
        page={panel.page}
        pages={panel.pages}
        total={panel.total}
        pageSize={panel.pageSize}
        onPage={panel.setPage}
        rangeLabel={t('review.page', { page: panel.page, pages: panel.pages })}
        prevLabel={t('review.prev')}
        nextLabel={t('review.next')}
      />
    </Stack>
  )
}
