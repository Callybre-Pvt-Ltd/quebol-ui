import type { TFunction } from 'i18next'

import type { MenuItem } from '@/types/menu'
import { isOrderable } from '@/utils/customer/dish'
import { formatClock } from '@/utils/opening-hours'

/** Why a dish cannot be ordered, in as few words as fit on its card. */
export function unavailableLabel(t: TFunction<'guest'>, item: MenuItem): string | null {
  if (isOrderable(item)) return null
  if (!item.isAvailable) return t('dish.soldOut')
  return windowLabel(t, item) ?? t('dish.soldOut')
}

export function windowLabel(t: TFunction<'guest'>, item: MenuItem): string | null {
  const from = formatClock(item.availableFrom)
  const until = formatClock(item.availableUntil)
  if (from && until) return t('dish.window', { from, until })
  if (from) return t('dish.windowFrom', { from })
  if (until) return t('dish.windowUntil', { until })
  return null
}

/** Mild is the default, so only heat worth knowing about is named. */
export function spiceLabel(t: TFunction<'guest'>, item: MenuItem): string | null {
  const level = Math.min(3, item.spiceLevel)
  if (level === 1) return t('dish.spice.1')
  if (level === 2) return t('dish.spice.2')
  if (level === 3) return t('dish.spice.3')
  return null
}
