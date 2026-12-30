import { Instagram, MapPin, Star } from 'lucide-react'

import type { PublicRestaurant } from '@/types/restaurant'

export function followLinks(restaurant: PublicRestaurant) {
  return [
    { id: 'google', icon: Star, href: restaurant.googleReviewUrl?.trim() },
    { id: 'instagram', icon: Instagram, href: restaurant.instagramUrl?.trim() },
    { id: 'maps', icon: MapPin, href: restaurant.mapsUrl?.trim() },
  ] as const
}
