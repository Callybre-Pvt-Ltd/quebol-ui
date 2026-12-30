import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import { reviewsApi } from '@/lib/api/reviews'
import { queryKeys } from '@/lib/query/keys'

const PAGE_SIZE = 12

export function useReviewsPanel(restaurantId: string) {
  const [page, setPage] = useState(1)
  const summary = useQuery({
    queryKey: queryKeys.reviewSummary(restaurantId),
    queryFn: () => reviewsApi.summary(restaurantId),
  })
  const list = useQuery({
    queryKey: queryKeys.reviews(restaurantId, page),
    queryFn: () => reviewsApi.list(restaurantId, page, PAGE_SIZE),
    placeholderData: (previous) => previous,
  })
  const total = list.data?.total ?? 0

  return {
    summary: summary.data,
    reviews: list.data?.items ?? [],
    total,
    page,
    pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    pageSize: PAGE_SIZE,
    setPage,
    isLoading: summary.isLoading || list.isLoading,
    isError: summary.isError || list.isError,
    retry: () => {
      void summary.refetch()
      void list.refetch()
    },
  }
}
