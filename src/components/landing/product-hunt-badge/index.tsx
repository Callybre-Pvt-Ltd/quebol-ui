import { useTranslation } from 'react-i18next'

import { PRODUCT_HUNT } from '@/constants/site'

import { Badge } from './styled'

/** Product Hunt's own badge. They draw it, so its vote count stays current. */
export function ProductHuntBadge() {
  const { t } = useTranslation('landing')

  return (
    <Badge href={PRODUCT_HUNT.badgeLink} target="_blank" rel="noopener noreferrer">
      <img src={PRODUCT_HUNT.badgeImage} alt={t('productHunt.badgeAlt')} width={250} height={54} />
    </Badge>
  )
}
