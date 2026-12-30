export type OfferKind = 'PERCENT' | 'FLAT' | 'BOGO' | 'COMBO'

/** Whether an offer's `value` is read as a percentage or as rupees. */
export type OfferValueKind = 'PERCENT' | 'AMOUNT'

export type OfferState = 'DRAFT' | 'SCHEDULED' | 'LIVE' | 'EXPIRED'

export interface Offer {
  id: string
  restaurantId: string
  kind: OfferKind
  valueKind: OfferValueKind
  title: string
  description: string | null
  terms: string | null
  imageUrl: string | null
  couponCode: string | null
  value: number | null
  minItemCount: number
  maxItemCount: number | null
  minOrderAmount: number
  startsAt: string | null
  endsAt: string | null
  isActive: boolean
  sortOrder: number
  state: OfferState
}

export interface PublicOffer {
  id: string
  kind: OfferKind
  valueKind: OfferValueKind
  title: string
  description: string | null
  terms: string | null
  imageUrl: string | null
  couponCode: string | null
  value: number | null
  minItemCount: number
  maxItemCount: number | null
  minOrderAmount: number
  endsAt: string | null
}

export interface OfferPayload {
  kind: OfferKind
  valueKind: OfferValueKind
  title: string
  description: string | null
  terms: string | null
  couponCode: string | null
  value: number | null
  minItemCount: number
  maxItemCount: number | null
  minOrderAmount: number
  startsAt: string | null
  endsAt: string | null
  isActive: boolean
}
