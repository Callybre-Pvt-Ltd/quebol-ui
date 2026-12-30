import { useTranslation } from 'react-i18next'

import { PageHeader } from '@/components/global/page-header'
import { MerchantCard } from '@/components/payments/merchant-card'
import { PaymentHistory } from '@/components/payments/payment-history'

import { usePaymentsPage } from './helper'
import { Page, Stack } from './styled'

/** The venue's Cashfree account, and every payment taken through it. */
export function PaymentsPage() {
  const { t } = useTranslation('payments')
  const { restaurantId } = usePaymentsPage()

  return (
    <Page>
      <PageHeader title={t('page.title')} hint={t('page.hint')} />
      {/* Keyed by venue: switching must not carry a filter, a half-typed form or
          an open refund from one restaurant into another. */}
      <Stack key={restaurantId}>
        <MerchantCard restaurantId={restaurantId} />
        <PaymentHistory restaurantId={restaurantId} />
      </Stack>
    </Page>
  )
}
