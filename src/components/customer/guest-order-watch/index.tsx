import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { IconButton } from '@/components/global/icon-button'
import type { CustomerOutlet } from '@/hooks/customer/context'

import { useGuestOrderWatch } from './helper'
import { Body, Copy, Slot, Title } from './styled'

export function GuestOrderWatch({ context }: { context: CustomerOutlet }) {
  const { t } = useTranslation(['guest', 'common'])
  const { notice, dismiss, open } = useGuestOrderWatch(context)
  if (!notice) return null

  return (
    <Slot role="alert">
      <Copy>
        <Title>{t(`track.headline.${notice.status}`)}</Title>
        {notice.reason && <Body>{t('watch.reason', { reason: notice.reason })}</Body>}
      </Copy>
      <Button size="sm" variant="outline" onClick={open}>
        {t('watch.see')}
      </Button>
      <IconButton
        type="button"
        size="sm"
        tone="ghost"
        label={t('common:actions.close')}
        icon={<X aria-hidden />}
        onClick={dismiss}
      />
    </Slot>
  )
}
