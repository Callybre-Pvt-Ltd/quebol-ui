import { Bell, BellRing } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { IconButton } from '@/components/global/icon-button'

import { useCallWaiter } from './helper'

export interface CallWaiterButtonProps {
  /** Just the bell, for a toolbar that has no room for words. */
  iconOnly?: boolean
}

export function CallWaiterButton({ iconOnly = false }: CallWaiterButtonProps) {
  const { t } = useTranslation('guest')
  const call = useCallWaiter()
  if (!call.show) return null

  const label = call.called ? t('waiter.called') : t('waiter.action')
  const icon = call.called ? <BellRing aria-hidden /> : <Bell aria-hidden />

  return iconOnly ? (
    <IconButton
      type="button"
      label={label}
      icon={icon}
      disabled={call.called || call.busy}
      onClick={call.request}
    />
  ) : (
    <Button
      variant="outline"
      leftIcon={icon}
      loading={call.busy}
      disabled={call.called}
      onClick={call.request}
    >
      {label}
    </Button>
  )
}
