import { ChevronDown, MapPin, Phone, Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { PublicRestaurant } from '@/types/restaurant'
import { hideBrokenImage } from '@/utils/image'

import { useVenueHero } from './helper'
import {
  Action,
  Actions,
  Cover,
  Cuisine,
  Description,
  Details,
  Fact,
  Facts,
  Hero,
  Identity,
  Info,
  InfoToggle,
  Logo,
  Name,
  Names,
  Place,
} from './styled'

export interface VenueHeroProps {
  restaurant: PublicRestaurant
  tableLabel: string | null
}

export function VenueHero({ restaurant, tableLabel }: VenueHeroProps) {
  const { t } = useTranslation('guest')
  const hero = useVenueHero(restaurant)

  return (
    <Hero>
      {restaurant.coverImageUrl && (
        <Cover src={restaurant.coverImageUrl} alt="" fetchPriority="high" onError={hideBrokenImage} />
      )}
      <Info>
        <Identity>
          {restaurant.logoUrl && (
            <Logo src={restaurant.logoUrl} alt="" width={52} height={52} onError={hideBrokenImage} />
          )}
          <Names>
            <Name>{restaurant.name}</Name>
            {restaurant.cuisine && <Cuisine>{restaurant.cuisine}</Cuisine>}
          </Names>
          {tableLabel && <Place>{tableLabel}</Place>}
        </Identity>

        <Facts>
          {hero.openLabel && <Fact $good={hero.isOpen === true}>{hero.openLabel}</Fact>}
          {hero.rating && (
            <Fact>
              <Star aria-hidden />
              <strong>{hero.rating}</strong>
              <span>({hero.ratingCount})</span>
            </Fact>
          )}
          {restaurant.isPureVeg && <Fact $good>{t('venue.pureVeg')}</Fact>}
          {hero.hasDetails && (
            <InfoToggle
              type="button"
              aria-expanded={hero.expanded}
              onClick={hero.toggle}
              $open={hero.expanded}
            >
              {hero.expanded ? t('venue.hideInfo') : t('venue.info')}
              <ChevronDown aria-hidden />
            </InfoToggle>
          )}
        </Facts>

        {hero.hasDetails && hero.expanded && (
          <Details>
            {hero.hours && <Fact>{hero.hours}</Fact>}
            {restaurant.description && <Description>{restaurant.description}</Description>}
            {(hero.telHref || hero.mapsHref) && (
              <Actions>
                {hero.telHref && (
                  <Action href={hero.telHref}>
                    <Phone aria-hidden />
                    {t('venue.call')}
                  </Action>
                )}
                {hero.mapsHref && (
                  <Action href={hero.mapsHref} target="_blank" rel="noopener noreferrer">
                    <MapPin aria-hidden />
                    {t('venue.directions')}
                  </Action>
                )}
              </Actions>
            )}
          </Details>
        )}
      </Info>
    </Hero>
  )
}
