import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/global/action-menu'
import { Badge } from '@/components/global/badge'
import type { Offer } from '@/types/offer'
import { renderOfferKindIcon } from '@/utils/offers/kind-icon'
import { offerSentence, offerToForm } from '@/utils/offers/offer-form'

import { offerActions, runsLabel, STATE_TONES } from './helper'
import { Card, Code, Copy, Facts, Icon, Sentence, Title, Tools } from './styled'

export interface OfferCardProps {
  offer: Offer
  currency: string
  busy: boolean
  onPick: (action: string) => void
}

export function OfferCard({ offer, currency, busy, onPick }: OfferCardProps) {
  const { t } = useTranslation('menuManager')

  return (
    <Card>
      <Icon aria-hidden>{renderOfferKindIcon(offer.kind, 18)}</Icon>
      <Copy>
        <Title type="button" onClick={() => onPick('edit')}>
          {offer.title}
        </Title>
        <Sentence>{offerSentence(t, offerToForm(offer), currency)}</Sentence>
        <Facts>
          {offer.couponCode ? <Code>{offer.couponCode}</Code> : <span>{t('offer.bannerOnly')}</span>}
          <span>{runsLabel(offer, t)}</span>
        </Facts>
      </Copy>
      <Tools>
        <Badge tone={STATE_TONES[offer.state]} dot>
          {t(`offer.states.${offer.state}`)}
        </Badge>
        <ActionMenu
          label={t('offer.actions', { name: offer.title })}
          items={offerActions(offer, t)}
          loading={busy}
          onPick={onPick}
        />
      </Tools>
    </Card>
  )
}
