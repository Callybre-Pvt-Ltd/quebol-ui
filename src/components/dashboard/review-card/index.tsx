import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { StarRating } from '@/components/global/star-rating'
import type { Review } from '@/types/review'
import { formatDate } from '@/utils/format'

import { Body, Card, DateText, Improve, OrderLink, Quiet, Top } from './styled'

export function ReviewCard({ review }: { review: Review }) {
  const { t } = useTranslation('menuManager')

  return (
    <Card>
      <Top>
        <StarRating value={review.rating} readOnly size="sm" />
        <DateText>{formatDate(review.createdAt)}</DateText>
      </Top>
      {review.comment ? <Body>{review.comment}</Body> : <Quiet>{t('review.noComment')}</Quiet>}
      {review.improvement && (
        <Improve>
          <strong>{t('review.improve')}</strong> {review.improvement}
        </Improve>
      )}
      {review.orderId && (
        <OrderLink as={Link} to={`/dashboard?order=${review.orderId}`}>
          {t('review.order')}
        </OrderLink>
      )}
    </Card>
  )
}
