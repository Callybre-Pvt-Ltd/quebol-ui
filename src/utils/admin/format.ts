import { formatDate, formatTime } from '@/utils/format'

export function formatMoment(iso: string): string {
  return `${formatDate(iso)}, ${formatTime(iso)}`
}

export function formatCount(value: number): string {
  return value.toLocaleString('en-IN')
}

/** Short money for a chart axis, where the full figure would not fit. */
export function formatCompactMoney(value: number): string {
  return `₹${value.toLocaleString('en-IN', { notation: 'compact', maximumFractionDigits: 1 })}`
}

export function menuUrl(slug: string): string {
  return `${window.location.origin}/r/${slug}/menu`
}
