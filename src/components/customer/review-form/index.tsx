import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { TextArea } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import { StarRating } from '@/components/global/star-rating'
import { REVIEW_TAGS } from '@/constants/review-tags'

import { useReviewForm } from './helper'
import type { ReviewFormValues } from './helper'
import { ErrorText, Stack, TagChip, TagRow } from './styled'

export interface ReviewFormProps {
  submitted?: boolean
  loading?: boolean
  error?: string
  onSubmit: (values: ReviewFormValues) => void
}

export function ReviewForm({ submitted, loading, error, onSubmit }: ReviewFormProps) {
  const { t } = useTranslation('guest')
  const form = useReviewForm()

  if (submitted) {
    return (
      <Notice tone="success" title={t('review.thanksTitle')}>
        {t('review.thanks')}
      </Notice>
    )
  }

  return (
    <Card title={t('review.title')}>
      <Stack>
        <div>
          <StarRating
            value={form.form.rating}
            size="lg"
            label={t('review.stars')}
            onChange={form.setRating}
          />
          {form.missing && <ErrorText role="alert">{t('review.needStars')}</ErrorText>}
        </div>
        <TagRow role="group" aria-label={t('review.tagsLabel')}>
          {REVIEW_TAGS.map((tag) => (
            <TagChip
              key={tag.id}
              type="button"
              aria-pressed={form.tags.has(tag.id)}
              $active={form.tags.has(tag.id)}
              onClick={() => form.toggleTag(tag.id)}
            >
              {t(`review.tags.${tag.id}`)}
            </TagChip>
          ))}
        </TagRow>
        <TextArea
          label={t('review.comment')}
          rows={2}
          maxLength={1000}
          value={form.form.comment}
          onChange={(event) => form.setComment(event.target.value)}
        />
        <TextArea
          label={t('review.improvement')}
          rows={2}
          maxLength={1000}
          value={form.form.improvement}
          onChange={(event) => form.setImprovement(event.target.value)}
        />
        {error && <Notice tone="danger">{error}</Notice>}
        <Button type="button" fullWidth loading={loading} onClick={() => form.submit(onSubmit)}>
          {t('review.submit')}
        </Button>
      </Stack>
    </Card>
  )
}
