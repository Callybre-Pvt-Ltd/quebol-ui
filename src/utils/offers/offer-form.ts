import type { TFunction } from 'i18next'

import type { Offer, OfferKind, OfferPayload, OfferValueKind } from '@/types/offer'
import { formatMoney } from '@/utils/format'
import { parsePrice } from '@/utils/menu/price'

export const OFFER_KINDS: OfferKind[] = ['PERCENT', 'FLAT', 'BOGO', 'COMBO']

export interface OfferForm {
  kind: OfferKind
  valueKind: OfferValueKind
  title: string
  description: string
  terms: string
  couponCode: string
  value: string
  minItemCount: string
  maxItemCount: string
  minOrderAmount: string
  startsAt: string
  endsAt: string
  isActive: boolean
}

export const EMPTY_OFFER: OfferForm = {
  kind: 'PERCENT',
  valueKind: 'PERCENT',
  title: '',
  description: '',
  terms: '',
  couponCode: '',
  value: '',
  minItemCount: '1',
  maxItemCount: '',
  minOrderAmount: '',
  startsAt: '',
  endsAt: '',
  isActive: true,
}

/** Offers built out of plates count items; offers on a bill ask for a spend. */
export function countsItems(kind: OfferKind): boolean {
  return kind === 'BOGO' || kind === 'COMBO'
}

/** Percent and flat answer this in their own name. The others go either way. */
export function valueKindOf(form: Pick<OfferForm, 'kind' | 'valueKind'>): OfferValueKind {
  if (form.kind === 'PERCENT') return 'PERCENT'
  if (form.kind === 'FLAT') return 'AMOUNT'
  return form.valueKind
}

export function offerToForm(offer: Offer): OfferForm {
  return {
    kind: offer.kind,
    valueKind: offer.valueKind ?? 'PERCENT',
    title: offer.title,
    description: offer.description ?? '',
    terms: offer.terms ?? '',
    couponCode: offer.couponCode ?? '',
    value: offer.value === null ? '' : String(offer.value),
    minItemCount: String(offer.minItemCount ?? 1),
    maxItemCount: offer.maxItemCount === null ? '' : String(offer.maxItemCount),
    minOrderAmount: offer.minOrderAmount ? String(offer.minOrderAmount) : '',
    startsAt: offer.startsAt ?? '',
    endsAt: offer.endsAt ?? '',
    isActive: offer.isActive,
  }
}

export function offerToPayload(form: OfferForm): OfferPayload {
  return {
    kind: form.kind,
    valueKind: valueKindOf(form),
    title: form.title.trim(),
    description: form.description.trim() || null,
    terms: form.terms.trim() || null,
    couponCode: form.couponCode.trim().toUpperCase() || null,
    value: parsePrice(form.value),
    minItemCount: countsItems(form.kind) ? Number(form.minItemCount) || 1 : 1,
    maxItemCount: countsItems(form.kind) ? Number(form.maxItemCount) || null : null,
    minOrderAmount: countsItems(form.kind) ? 0 : (parsePrice(form.minOrderAmount) ?? 0),
    startsAt: form.startsAt || null,
    endsAt: form.endsAt || null,
    isActive: form.isActive,
  }
}

export type OfferErrors = Partial<Record<keyof OfferForm, string>>

export function validateOffer(form: OfferForm): OfferErrors {
  const errors: OfferErrors = {}
  const value = parsePrice(form.value)
  if (!form.title.trim()) errors.title = 'offerTitleNeeded'
  // Only "buy one get one" means something with no value: the cheapest is free.
  if (form.kind !== 'BOGO' && !value) errors.value = 'offerValueNeeded'
  if (valueKindOf(form) === 'PERCENT' && (value ?? 0) > 100) errors.value = 'offerPercentTooHigh'
  if (form.kind === 'BOGO' && (Number(form.minItemCount) || 0) < 2) {
    errors.minItemCount = 'offerTwoItems'
  }
  if (
    countsItems(form.kind) &&
    form.maxItemCount &&
    Number(form.maxItemCount) < (Number(form.minItemCount) || 1)
  ) {
    errors.maxItemCount = 'maxBelowMin'
  }
  if (form.startsAt && form.endsAt && new Date(form.endsAt) <= new Date(form.startsAt)) {
    errors.endsAt = 'offerEndsFirst'
  }
  return errors
}

/** What a guest gets, in one sentence. */
export function offerSentence(
  t: TFunction<'menuManager'>,
  form: OfferForm,
  currency: string,
): string {
  const value = parsePrice(form.value)
  const off = !value
    ? ''
    : valueKindOf(form) === 'PERCENT'
      ? t('offer.sentence.percent', { value })
      : t('offer.sentence.amount', { value: formatMoney(value, currency) })
  const count = Number(form.minItemCount) || 1
  if (form.kind === 'BOGO') {
    return off
      ? t('offer.sentence.cheapestOff', { count, off })
      : t('offer.sentence.cheapestFree', { count })
  }
  if (!off) return t('offer.sentence.none')
  if (form.kind === 'COMBO') return t('offer.sentence.combo', { count, off })
  const floor = parsePrice(form.minOrderAmount)
  return floor
    ? t('offer.sentence.billOver', { off, amount: formatMoney(floor, currency) })
    : t('offer.sentence.bill', { off })
}
