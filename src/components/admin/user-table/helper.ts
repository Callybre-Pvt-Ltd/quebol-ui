import type { TFunction } from 'i18next'

import type { AdminUser } from '@/types/admin'

export function venueLabel(user: AdminUser, t: TFunction): string {
  if (!user.restaurantName) return t('admin:users.noVenue')
  if (user.venueCount > 1) {
    return t('admin:users.moreVenues', { name: user.restaurantName, count: user.venueCount - 1 })
  }
  return user.restaurantName
}
