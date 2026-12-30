import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import type { ReviewFormValues } from '@/components/customer/review-form/helper'
import { useCustomerContext } from '@/hooks/customer/context'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { reviewsApi } from '@/lib/api/reviews'
import { customerPath } from '@/lib/customer/paths'
import { errorMessage } from '@/utils/error-message'

export function useReviewPage() {
  const { slug, tableNumber, roomNumber } = useCustomerContext()
  const { features } = usePlatformStatus()
  const navigate = useNavigate()
  const mutation = useMutation({
    mutationFn: (values: ReviewFormValues) =>
      reviewsApi.createPublic(slug, {
        rating: values.rating,
        comment: values.comment || undefined,
        improvement: values.improvement || undefined,
      }),
  })

  return {
    open: features.guestReviews,
    submit: mutation.mutate,
    submitted: mutation.isSuccess,
    loading: mutation.isPending,
    error: mutation.isError ? errorMessage(mutation.error) : '',
    goMenu: () => navigate(customerPath(slug, '/menu', tableNumber, roomNumber)),
  }
}
