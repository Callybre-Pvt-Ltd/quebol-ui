import { QrCode } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/global/empty-state'

import { Page } from './styled'

export function WelcomePage() {
  const { t } = useTranslation('guest')
  return (
    <Page>
      <EmptyState icon={QrCode} title={t('welcome.scanTitle')} hint={t('welcome.scanHint')} />
    </Page>
  )
}
