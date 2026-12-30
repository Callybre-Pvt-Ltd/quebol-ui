import { ShieldAlert } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import type { Impersonation } from '@/lib/dashboard/impersonation-store'

import { useMinutesLeft } from './helper'
import { Bar, Copy } from './styled'

/** On screen for as long as somebody from the platform is inside a venue's account. */
export function SupportBanner({
  session,
  leaving,
  onExit,
}: {
  session: Impersonation
  leaving: boolean
  onExit: () => void
}) {
  const { t } = useTranslation('shell')
  const minutes = useMinutesLeft(session.expiresAt, onExit)
  return (
    <Bar role="status">
      <ShieldAlert aria-hidden />
      <Copy>
        <strong>{t('support.viewing', { name: session.restaurantName })}</strong>
        <span>{t('support.hint', { count: minutes })}</span>
      </Copy>
      <Button size="sm" variant="outline" loading={leaving} onClick={onExit}>
        {t('support.exit')}
      </Button>
    </Bar>
  )
}
