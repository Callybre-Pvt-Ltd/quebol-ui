import type { TFunction } from 'i18next'

import type { QuoteLine } from '@/types/customer'

/** Reasons the guest can put right by choosing again. The rest can only be removed. */
const FIXABLE = new Set([
  'VARIANT_REQUIRED',
  'INVALID_VARIANT',
  'INVALID_ADDON',
  'ADDON_SELECTION_INVALID',
])

export function lineProblem(t: TFunction<'guest'>, line: QuoteLine | null) {
  if (!line || line.available) return null
  const reason = line.reason ?? ''
  return {
    text: t(`reason.${reason}` as 'reason.MENU_ITEM_UNAVAILABLE', {
      defaultValue: line.message ?? t('reason.MENU_ITEM_UNAVAILABLE'),
    }),
    fixable: FIXABLE.has(reason),
  }
}
