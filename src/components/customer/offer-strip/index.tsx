import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import { Modal } from '@/components/global/modal'
import { formatMoney } from '@/utils/format'
import { renderOfferKindIcon } from '@/utils/offers/kind-icon'

import { endsLabel, offerHeadline, useOfferStrip } from './helper'
import {
  Details,
  Headline,
  Icon,
  Meta,
  Offer,
  Rail,
  RuleList,
  Terms,
  Text,
  Title,
  Wrap,
} from './styled'

export interface OfferStripProps {
  slug: string
  currency: string
  /** Browsing guests can read an offer but have no cart to use it in. */
  canUse: boolean
  onOfferView: (offerId: string) => void
}

export function OfferStrip({ slug, currency, canUse, onOfferView }: OfferStripProps) {
  const { t } = useTranslation('guest')
  const strip = useOfferStrip(slug, onOfferView)
  const { active } = strip

  if (strip.offers.length === 0) return null

  return (
    <Wrap aria-label={t('offers.title')}>
      <Rail>
        {strip.offers.map((offer) => (
          <Offer key={offer.id} type="button" onClick={() => strip.open(offer)}>
            <Icon aria-hidden>{renderOfferKindIcon(offer.kind, 18)}</Icon>
            <Text>
              <Headline>{offerHeadline(t, offer, currency)}</Headline>
              <Meta>
                {offer.couponCode ? t('offers.code', { code: offer.couponCode }) : offer.title}
              </Meta>
            </Text>
          </Offer>
        ))}
      </Rail>

      {active && (
        <Modal
          open
          size="sm"
          onClose={strip.close}
          title={active.title}
          description={endsLabel(t, active) ?? undefined}
          footer={
            canUse && active.couponCode ? (
              <Button onClick={() => strip.use(active.couponCode!)}>{t('offers.use')}</Button>
            ) : undefined
          }
        >
          <Details>
            <Title>{offerHeadline(t, active, currency)}</Title>
            {active.description && <p>{active.description}</p>}
            {active.couponCode && (
              <p>
                {t('offers.code', { code: active.couponCode })}. {t('offers.codeHint')}
              </p>
            )}
            <div>
              <Terms>{t('offers.terms')}</Terms>
              <RuleList>
                <li>{t('offers.minItems', { count: Math.max(1, active.minItemCount) })}</li>
                {active.minOrderAmount > 0 && (
                  <li>
                    {t('offers.minOrder', { amount: formatMoney(active.minOrderAmount, currency) })}
                  </li>
                )}
                {active.terms && <li>{active.terms}</li>}
              </RuleList>
            </div>
          </Details>
        </Modal>
      )}
    </Wrap>
  )
}
