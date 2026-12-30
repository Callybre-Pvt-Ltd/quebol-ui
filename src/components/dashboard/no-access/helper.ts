import type { Restaurant } from '@/types/restaurant'

/**
 * Whether this venue's window has run out.
 *
 * Read live from the date rather than trusting a flag, so a window that ends at
 * midnight ends at midnight without anything having to refresh first. Super
 * admins are never locked out — they are the ones who hand access back.
 */
export function venueLocked(
  restaurant: Restaurant | null | undefined,
  isSuperAdmin: boolean | undefined,
): boolean {
  if (isSuperAdmin) return false
  if (!restaurant?.accessExpiresAt) return false
  const ends = new Date(restaurant.accessExpiresAt)
  if (Number.isNaN(ends.getTime())) return false
  return ends.getTime() <= Date.now()
}

export function formatDay(iso: string | null | undefined): string {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}
