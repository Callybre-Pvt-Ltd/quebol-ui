import { ChevronDown, MapPin, Phone, Star, UtensilsCrossed } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import type { PublicRestaurant } from '@/types/restaurant'
import { hideBrokenImage } from '@/utils/image'

import { useVenueHero } from './helper'
import {
  Action,
  Actions,
  Card,
  Cover,
  CoverWrap,
  Description,
  Details,
  Fact,
  Facts,
  Hero,
  Identity,
  Info,
  InfoToggle,
  Logo,
  Meta,
  Monogram,
  Name,
  Names,
  PlaceChip,
} from './styled'

export interface VenueHeroProps {
  restaurant: PublicRestaurant
  tableLabel: string | null
}

export function VenueHero({ restaurant, tableLabel }: VenueHeroProps) {
  const { t } = useTranslation('guest')
  const hero = useVenueHero(restaurant)
  const [expanded, setExpanded] = useState(false)
  const hasDetails = Boolean(restaurant.description || hero.telHref || hero.mapsHref)
  const initial = (restaurant.name.trim().charAt(0) || 'Q').toUpperCase()

  return (
    <Hero>
      <Card $hasCover={Boolean(restaurant.coverImageUrl)}>
        {restaurant.coverImageUrl && (
          <CoverWrap>
            <Cover src={restaurant.coverImageUrl} alt="" onError={hideBrokenImage} />
          </CoverWrap>
        )}
        <Info>
          <Identity>
            {restaurant.logoUrl ? (
              <Logo
                src={restaurant.logoUrl}
                alt=""
                width={48}
                height={48}
                onError={hideBrokenImage}
              />
            ) : (
              <Monogram aria-hidden>{initial}</Monogram>
            )}
            <Names>
              <Name>{restaurant.name}</Name>
              {restaurant.cuisine && <Meta>{restaurant.cuisine}</Meta>}
            </Names>
            {tableLabel && (
              <PlaceChip>
                <UtensilsCrossed aria-hidden />
                {tableLabel}
              </PlaceChip>
            )}
          </Identity>

          <Facts>
            {hero.openLabel && (
              <Badge tone={hero.isOpen ? 'success' : 'neutral'} dot>
                {hero.openLabel}
              </Badge>
            )}
            {restaurant.isPureVeg && <Badge tone="success">{t('venue.pureVeg')}</Badge>}
            {hero.rating && (
              <Fact $rating>
                <Star aria-hidden />
                <strong>{hero.rating}</strong>
                <span>({hero.ratingCount})</span>
              </Fact>
            )}
            {hero.hours && <Fact>{hero.hours}</Fact>}
            {hasDetails && (
              <InfoToggle
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded((value) => !value)}
                $open={expanded}
              >
                {expanded ? t('venue.hideInfo') : t('venue.info')}
                <ChevronDown aria-hidden />
              </InfoToggle>
            )}
          </Facts>

          {hasDetails && expanded && (
            <Details>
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
      </Card>
    </Hero>
  )
}
