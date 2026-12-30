import { useTranslation } from 'react-i18next'

import { Buttons } from '@/components/admin/shared/styled'
import { Button } from '@/components/global/button'
import { Notice } from '@/components/global/notice'
import { useSupportSession } from '@/hooks/admin/use-support-session/helper'
import { formatTime } from '@/utils/format'

import { useLiveSession } from './helper'
import { Slot } from './styled'

/** Shown across the console while a support session is still open on the server. */
export function OpenSession() {
  const { t } = useTranslation('admin')
  const support = useSupportSession()
  const session = useLiveSession(support.session)
  if (!session) return null
  return (
    <Slot>
      <Notice
        tone="warning"
        title={t('supportAccess.openTitle', {
          name: session.restaurantName,
          time: formatTime(session.expiresAt),
        })}
        action={
          <Buttons>
            <Button size="sm" variant="outline" onClick={() => support.enter(session)}>
              {t('supportAccess.resume')}
            </Button>
            <Button size="sm" variant="outline" loading={support.ending} onClick={support.end}>
              {t('supportAccess.end')}
            </Button>
          </Buttons>
        }
      >
        {session.reason}
      </Notice>
    </Slot>
  )
}
