import type { DayMoneyPoint } from '@/types/analytics'
import { formatMoney } from '@/utils/format'

/** Whole rupees. Paise only add noise on a dashboard. */
export function wholeMoney(value: number, currency = 'INR'): string {
  return formatMoney(Math.round(value), currency)
}

export function compactMoney(value: number, currency = 'INR'): string {
  const symbol = currency === 'INR' ? '₹' : `${currency} `
  return `${symbol}${compactNumber(value)}`
}

export function compactNumber(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    notation: value >= 1000 ? 'compact' : 'standard',
    maximumFractionDigits: 1,
  }).format(value)
}

export function hourLabel(hour: number): string {
  const display = hour % 12 === 0 ? 12 : hour % 12
  return `${display} ${hour < 12 ? 'am' : 'pm'}`
}

/** Venue days arrive as plain dates, so they are read at noon to stay on the same day. */
export function dayLabel(day: string): string {
  return new Date(`${day.slice(0, 10)}T12:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })
}

/** Past about a month, daily columns get too thin to read. Weeks still show the shape. */
export function groupByWeek(points: ReadonlyArray<DayMoneyPoint>): DayMoneyPoint[] {
  const weeks: DayMoneyPoint[] = []
  points.forEach((point, index) => {
    if (index % 7 === 0) weeks.push({ day: point.day, orders: 0, revenue: 0 })
    const week = weeks[weeks.length - 1]
    week.orders += point.orders
    week.revenue += point.revenue
  })
  return weeks
}

export function share(part: number, whole: number): string {
  if (whole <= 0) return '0%'
  return `${Math.min(100, Math.round((part / whole) * 100))}%`
}
