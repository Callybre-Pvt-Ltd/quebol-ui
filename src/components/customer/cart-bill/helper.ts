import type { Order } from '@/types/order'
import type { Quote } from '@/types/customer'

/** How much is missing before this can be sent. Zero when the minimum is met. */
export function minimumShortfall(quote: Quote | null, openOrder: Order | null): number {
  if (!quote || quote.meetsMinimum) return 0
  const counted = quote.subtotal + (openOrder?.subtotal ?? 0)
  return Math.max(0, Math.round((quote.minOrderAmount - counted) * 100) / 100)
}
