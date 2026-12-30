import type { MenuItem, PriceMode } from '@/types/menu'
import { formatMoney } from '@/utils/format'

const MAX_PRICE = 99_999_999.99

/** Keeps what a price field may hold: digits and one decimal point, two places. */
export function cleanPrice(value: string): string {
  const [whole, ...rest] = value.replace(/[^\d.]/g, '').split('.')
  return rest.length > 0 ? `${whole}.${rest.join('').slice(0, 2)}` : whole
}

export function cleanWhole(value: string): string {
  return value.replace(/\D/g, '')
}

/** A typed price, or null when it is not one the menu can store. */
export function parsePrice(value: string): number | null {
  if (!value.trim()) return null
  const amount = Number(value)
  return Number.isFinite(amount) && amount >= 0 && amount <= MAX_PRICE ? amount : null
}

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

/**
 * Where a price lands after a bulk change.
 *
 * Mirrors the server: half a paisa rounds up and nothing drops below zero. Worked
 * in whole paise so the preview never differs from the saved price by a rounding.
 */
export function movedPrice(price: number, mode: PriceMode, value: number): number {
  const paise = Math.round(price * 100)
  const step = Math.round(value * 100)
  const moved =
    mode === 'PERCENT'
      ? Math.floor((paise * (10_000 + step) * 2 + 10_000) / 20_000)
      : paise + step
  return Math.max(0, moved) / 100
}

export interface SizePrice {
  id: string
  name: string
  price: number
}

/** Every size at the full price a guest pays for it, in the order staff set. */
export function sizePrices(item: MenuItem): SizePrice[] {
  return [...item.variants]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((variant) => ({
      id: variant.id,
      name: variant.name,
      price: roundMoney(item.basePrice + variant.priceDelta),
    }))
}

/** One price, or the span when the dish comes in sizes that differ. */
export function priceLabel(item: MenuItem, currency: string): string {
  const prices = sizePrices(item).map((size) => size.price)
  if (prices.length === 0) return formatMoney(item.basePrice, currency)
  const low = Math.min(...prices)
  const high = Math.max(...prices)
  if (low === high) return formatMoney(low, currency)
  return `${formatMoney(low, currency)} – ${formatMoney(high, currency)}`
}
