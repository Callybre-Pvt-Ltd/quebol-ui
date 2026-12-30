import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { qrApi } from '@/lib/api/qr'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'

export function useReviewCode(restaurantId: string) {
  const { t } = useTranslation('tables')
  const { features } = usePlatformStatus()
  const query = useQuery({
    queryKey: queryKeys.reviewQr(restaurantId),
    queryFn: () => qrApi.review(restaurantId),
    enabled: features.guestReviews,
    staleTime: freshFor.ownAction,
  })
  return { t, query, shown: features.guestReviews }
}
