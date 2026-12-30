import { MessageSquareOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { ReviewForm } from '@/components/customer/review-form'
import { VenueFollow } from '@/components/customer/venue-follow'
import { Button } from '@/components/global/button'
import { EmptyState } from '@/components/global/empty-state'
import { useCustomerContext } from '@/hooks/customer/context'

import { useReviewPage } from './helper'
import { Hint, Page, Title } from './styled'

export function ReviewPage() {
  const { t } = useTranslation('guest')
  const { restaurant } = useCustomerContext()
  const page = useReviewPage()

  return (
    <Page>
      {page.open ? (
        <>
          <div>
            <Title>{t('review.pageTitle')}</Title>
            <Hint>{t('review.pageHint', { name: restaurant.name })}</Hint>
          </div>
          <ReviewForm
            submitted={page.submitted}
            loading={page.loading}
            error={page.error}
            onSubmit={page.submit}
          />
        </>
      ) : (
        <EmptyState
          icon={MessageSquareOff}
          title={t('review.off')}
          hint={t('review.offHint')}
        />
      )}
      <VenueFollow restaurant={restaurant} />
      <Button variant="outline" fullWidth onClick={page.goMenu}>
        {t('track.backToMenu')}
      </Button>
    </Page>
  )
}
