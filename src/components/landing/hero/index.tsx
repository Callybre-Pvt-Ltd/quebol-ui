import { useTranslation } from 'react-i18next'

import { CtaLink } from '@/components/landing/cta-link'
import { ProductHuntBadge } from '@/components/landing/product-hunt-badge'
import { ProductShot } from '@/components/landing/product-shot'
import { SHOTS } from '@/constants/landing-shots'
import { SECTIONS, sectionPath } from '@/constants/site'

import { Actions, Board, Copy, Inner, Lead, Phone, Shell, Title, Visual } from './styled'

export function Hero({ cta }: { cta: { to: string; label: string } }) {
  const { t } = useTranslation('landing')

  return (
    <Shell>
      <Inner>
        <Copy>
          <Title>{t('hero.title')}</Title>
          <Lead>{t('hero.lead')}</Lead>
          <Actions>
            <CtaLink to={cta.to}>{cta.label}</CtaLink>
            <CtaLink to={sectionPath(SECTIONS.howItWorks)} variant="outline">
              {t('hero.secondary')}
            </CtaLink>
          </Actions>
          <ProductHuntBadge />
        </Copy>
        <Visual>
          <Board>
            <ProductShot
              image={SHOTS.board}
              phoneImage={SHOTS.boardPhone}
              alt={t('hero.boardAlt')}
              eager
            />
          </Board>
          <Phone>
            <ProductShot image={SHOTS.guestCheckin} alt={t('hero.phoneAlt')} device="phone" eager />
          </Phone>
        </Visual>
      </Inner>
    </Shell>
  )
}
