import type { TFunction } from 'i18next'

import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import type { Tone } from '@/styles/theme'
import type { Offer, OfferState } from '@/types/offer'
import { formatDate } from '@/utils/format'

export const STATE_TONES: Record<OfferState, Tone> = {
  LIVE: 'success',
  SCHEDULED: 'info',
  DRAFT: 'neutral',
  EXPIRED: 'neutral',
}

export function offerActions(offer: Offer, t: TFunction<'menuManager'>): ActionMenuItem[] {
  return [
    { id: 'edit', label: t('offer.edit') },
    { id: 'toggle', label: t(offer.isActive ? 'offer.takeOff' : 'offer.putOn') },
    { id: 'delete', label: t('offer.delete'), danger: true },
  ]
}

export function runsLabel(offer: Offer, t: TFunction<'menuManager'>): string {
  const from = offer.startsAt && formatDate(offer.startsAt)
  const until = offer.endsAt && formatDate(offer.endsAt)
  if (from && until) return t('offer.runs.between', { from, until })
  if (from) return t('offer.runs.from', { from })
  if (until) return t('offer.runs.until', { until })
  return t('offer.runs.always')
}
