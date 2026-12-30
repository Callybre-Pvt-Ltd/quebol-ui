import type { TFunction } from 'i18next'

import type { ReviewSummary } from '@/types/review'

export function starRows(summary: ReviewSummary, t: TFunction<'menuManager'>) {
  return [5, 4, 3, 2, 1].map((star) => {
    const count = summary.distribution[String(star)] ?? 0
    return {
      id: String(star),
      label: t('review.stars', { count: star }),
      value: count,
      display: String(count),
    }
  })
}
