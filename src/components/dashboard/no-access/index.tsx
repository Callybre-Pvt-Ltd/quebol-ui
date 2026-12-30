import { Lock } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { CONTACT } from '@/constants/contact'
import type { Restaurant } from '@/types/restaurant'

import { formatDay } from './helper'
import { Actions, Body, Card, Contact, IconFrame, Note, Title, Wrap } from './styled'

export interface NoAccessProps {
  restaurant: Restaurant
  /** Shown only when this person has somewhere else to go. */
  onSwitch?: () => void
}

/**
 * What a venue sees once its access window has ended.
 *
 * Deliberately calm and specific: the kitchen has done nothing wrong, nothing of
 * theirs has been deleted, and the only thing that will fix it is a word with
 * the Quebol team.
 */
export function NoAccess({ restaurant, onSwitch }: NoAccessProps) {
  const { t } = useTranslation('auth')
  const ended = formatDay(restaurant.accessExpiresAt)

  return (
    <Wrap>
      <Card>
        <IconFrame aria-hidden>
          <Lock />
        </IconFrame>
        <Title>{t('locked.title', { name: restaurant.name })}</Title>
        <Body>
          {t('locked.body')} {ended && t('locked.endedOn', { date: ended })}
        </Body>
        {restaurant.accessNote && <Note>{restaurant.accessNote}</Note>}
        <Body>{t('locked.dataSafe')}</Body>
        <Actions>
          {onSwitch && (
            <Button variant="outline" onClick={onSwitch}>
              {t('locked.switchVenue')}
            </Button>
          )}
          <Contact href={CONTACT.emailHref}>{t('locked.contact')}</Contact>
        </Actions>
      </Card>
    </Wrap>
  )
}
