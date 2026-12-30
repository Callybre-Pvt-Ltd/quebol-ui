import { useTranslation } from 'react-i18next'

import { poweredByHref } from './helper'
import { Brand, Cta, Footer, Link } from './styled'

interface PoweredByProps {
  referralCode: string | null | undefined
}

/** A quiet footer on the guest menu. Every guest is a possible next owner. */
export function PoweredBy({ referralCode }: PoweredByProps) {
  const { t } = useTranslation('referral')

  return (
    <Footer>
      <Link href={poweredByHref(referralCode)} target="_blank" rel="noopener">
        <span>
          {t('poweredBy.prefix')} <Brand>{t('poweredBy.brand')}</Brand>
        </span>
        <Cta>{t('poweredBy.cta')}</Cta>
      </Link>
    </Footer>
  )
}
