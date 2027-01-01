import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useNow } from '@/hooks/global/use-now/helper'
import { reviewsApi } from '@/lib/api/reviews'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { formatClock, serviceWindow } from '@/utils/opening-hours'
import type { ServiceWindow } from '@/utils/opening-hours'
import type { PublicRestaurant } from '@/types/restaurant'

/** Ratings below this many reviews are noise, not social proof. */
const MIN_REVIEWS_TO_SHOW = 3

function openLabel(service: ServiceWindow) {
  if (service.open && service.closesAt) {
    return { key: 'venue.openUntil', time: formatClock(service.closesAt) } as const
  }
  if (service.opensAt) {
    return { key: 'venue.opensAt', time: formatClock(service.opensAt) } as const
  }
  return { key: service.slots.length > 0 ? 'venue.closed' : 'venue.closedToday', time: '' } as const
}

export function useVenueHero(restaurant: PublicRestaurant) {
  const { t } = useTranslation('guest')
  const now = useNow(60_000)
  const [expanded, setExpanded] = useState(false)
  const summaryQuery = useQuery({
    queryKey: queryKeys.publicReviewSummary(restaurant.slug),
    queryFn: () => reviewsApi.publicSummary(restaurant.slug),
    enabled: Boolean(restaurant.slug),
    staleTime: freshFor.slow,
  })

  const summary = summaryQuery.data
  const showRating = Boolean(summary && summary.count >= MIN_REVIEWS_TO_SHOW)
  const service = serviceWindow(restaurant.openingHours, new Date(now))
  const label = openLabel(service)

  const hours =
    service.slots.length > 0
      ? t('venue.today', {
          hours: service.slots
            .map((slot) => `${formatClock(slot.opens)} – ${formatClock(slot.closes)}`)
            .join(', '),
        })
      : null

  return {
    expanded,
    toggle: () => setExpanded((value) => !value),
    hasDetails: Boolean(
      restaurant.description || hours || restaurant.phone || restaurant.mapsUrl || restaurant.address,
    ),
    rating: showRating && summary ? summary.average.toFixed(1) : null,
    ratingCount: summary?.count ?? 0,
    isOpen: service.open,
    openLabel: service.open === null ? null : t(label.key, { time: label.time }),
    hours,
    telHref: restaurant.phone ? `tel:${restaurant.phone.replace(/\s+/g, '')}` : null,
    mapsHref:
      restaurant.mapsUrl?.trim() ||
      (restaurant.address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${restaurant.name} ${restaurant.address}`,
          )}`
        : null),
  }
}
