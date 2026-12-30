import type { TFunction } from 'i18next'

import type { ActionMenuItem } from '@/components/global/action-menu/helper'

export type BulkChoice =
  | 'SET_AVAILABLE'
  | 'SET_UNAVAILABLE'
  | 'SET_FEATURED'
  | 'UNSET_FEATURED'
  | 'move'
  | 'price'
  | 'delete'

/** Everything past the two a kitchen reaches for mid-service. */
export function moreActions(t: TFunction<'menuManager'>): ActionMenuItem[] {
  return [
    { id: 'price', label: t('bulk.price') },
    { id: 'move', label: t('bulk.move') },
    { id: 'SET_FEATURED', label: t('bulk.feature') },
    { id: 'UNSET_FEATURED', label: t('bulk.unfeature') },
    { id: 'delete', label: t('bulk.delete'), danger: true },
  ]
}
