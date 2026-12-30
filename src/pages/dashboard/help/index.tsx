import { useTranslation } from 'react-i18next'

import { VenueScreen } from '@/components/dashboard/venue-screen'
import { Button } from '@/components/global/button'
import { PageHeader } from '@/components/global/page-header'
import { HowTo } from '@/components/support/how-to'
import { RequestForm } from '@/components/support/request-form'
import { RequestList } from '@/components/support/request-list'

import { useHelpPage } from './helper'
import { Columns, Page } from './styled'

export function HelpPage() {
  const { t } = useTranslation('admin')
  const page = useHelpPage()
  return (
    <VenueScreen>
      {(restaurant) => (
        <Page>
          <PageHeader
            title={t('help.title')}
            hint={t('help.hint')}
            actions={<Button size="sm" onClick={page.ask}>{t('help.ask')}</Button>}
          />
          <Columns>
            <HowTo />
            <RequestList restaurantId={restaurant.id} />
          </Columns>
          {page.asking && <RequestForm restaurantId={restaurant.id} onClose={page.close} />}
        </Page>
      )}
    </VenueScreen>
  )
}
