import type { Tone } from '@/styles/theme'

export interface DeltaView {
  text: string
  tone: Tone
  direction: 'up' | 'down' | 'flat'
}

export function deltaView(delta: number | null | undefined, lowerIsBetter: boolean): DeltaView | null {
  if (delta === null || delta === undefined || !Number.isFinite(delta)) return null
  const rounded = Math.round(delta)
  if (rounded === 0) return { text: '0%', tone: 'neutral', direction: 'flat' }
  const good = rounded > 0 !== lowerIsBetter
  return {
    text: `${Math.abs(rounded).toLocaleString('en-IN')}%`,
    tone: good ? 'success' : 'danger',
    direction: rounded > 0 ? 'up' : 'down',
  }
}

/** Percent change, or null when the earlier period had nothing in it. */
export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null
  return ((current - previous) / previous) * 100
}
