import { useTranslation } from 'react-i18next'

import { ReviewsPanel } from '@/components/dashboard/reviews-panel'
import { VenueScreen } from '@/components/dashboard/venue-screen'
import { PageHeader } from '@/components/global/page-header'

import { Page } from './styled'

export function RatingsPage() {
  const { t } = useTranslation('menuManager')

  return (
    <VenueScreen cards={3}>
      {(restaurant) => (
        <Page>
          <PageHeader title={t('review.title')} hint={t('review.hint')} />
          <ReviewsPanel key={restaurant.id} restaurantId={restaurant.id} />
        </Page>
      )}
    </VenueScreen>
  )
}
