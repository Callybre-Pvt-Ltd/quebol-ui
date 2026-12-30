import { useTranslation } from 'react-i18next'

import { Card } from '@/components/global/card'
import type { PublicRestaurant } from '@/types/restaurant'

import { followLinks } from './helper'
import { FollowLink, Links } from './styled'

export interface VenueFollowProps {
  restaurant: PublicRestaurant
}

export function VenueFollow({ restaurant }: VenueFollowProps) {
  const { t } = useTranslation('guest')
  const links = followLinks(restaurant)
  if (!links.some((link) => link.href)) return null

  return (
    <Card title={t('follow.title', { name: restaurant.name })}>
      <Links>
        {links.map(
          ({ id, icon: Icon, href }) =>
            href && (
              <FollowLink key={id} href={href} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden />
                {t(`follow.${id}`)}
              </FollowLink>
            ),
        )}
      </Links>
    </Card>
  )
}
