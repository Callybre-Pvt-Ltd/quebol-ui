import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'

import { usePrivacyNotice } from './helper'
import { Actions, Body, Card, More, Title, Wrap } from './styled'

/**
 * Asks once, and the answer changes something real.
 *
 * Everything Quebol keeps on a device is strictly necessary except one
 * anonymous counter, so this does not pretend to offer a dozen toggles it would
 * ignore. "Essential only" stops that counter being created and deletes it if it
 * already exists.
 *
 * Named for what it is rather than "cookie banner": ad blockers match that
 * phrase in a URL, and in dev Vite serves every module at its real path — so the
 * old name got the import blocked and took the whole app down with it.
 */
export function PrivacyNotice() {
  const { t } = useTranslation('legal')
  const banner = usePrivacyNotice()
  if (!banner.open) return null

  return (
    <Wrap role="dialog" aria-label={t('banner.title')}>
      <Card>
        <Title>{t('banner.title')}</Title>
        <Body>
          {t('banner.body')} <More to="/cookies">{t('banner.more')}</More>
        </Body>
        <Actions>
          <Button variant="outline" onClick={banner.essentialOnly}>
            {t('banner.essential')}
          </Button>
          <Button variant="outline" onClick={banner.acceptAll}>
            {t('banner.acceptAll')}
          </Button>
        </Actions>
      </Card>
    </Wrap>
  )
}
