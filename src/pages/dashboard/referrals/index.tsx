import { Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { PageHeader } from '@/components/global/page-header'
import { ReferralPanel } from '@/components/referral/referral-panel'

import { useReferralsPage } from './helper'
import { Page } from './styled'

/** Owners bringing in owners: the share link and the leaderboard. */
export function ReferralsPage() {
  const { t } = useTranslation('referral')
  const { allowed, restaurantId } = useReferralsPage()

  if (!allowed) return <Navigate to="/dashboard" replace />

  return (
    <Page>
      <PageHeader title={t('page.title')} hint={t('page.hint')} />
      <ReferralPanel restaurantId={restaurantId} />
    </Page>
  )
}
