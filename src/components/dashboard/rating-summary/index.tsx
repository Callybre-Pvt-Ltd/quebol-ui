import { useTranslation } from 'react-i18next'

import { BarList } from '@/components/global/bar-list'
import { StarRating } from '@/components/global/star-rating'
import type { ReviewSummary } from '@/types/review'

import { starRows } from './helper'
import { Average, Card, Count, Score } from './styled'

export function RatingSummary({ summary }: { summary: ReviewSummary }) {
  const { t } = useTranslation('menuManager')

  return (
    <Card>
      <Score>
        <Average>{summary.average.toFixed(1)}</Average>
        <StarRating value={summary.average} readOnly size="md" />
        <Count>{t('review.count', { count: summary.count })}</Count>
      </Score>
      <BarList label={t('review.split')} items={starRows(summary, t)} />
    </Card>
  )
}
