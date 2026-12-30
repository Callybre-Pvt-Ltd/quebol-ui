import type { DayHours, HoursSlot, OpeningHours } from '@/types/restaurant'

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const

export interface ServiceWindow {
  /** ``null`` when the venue has not set any hours: show nothing rather than guess. */
  open: boolean | null
  closesAt: string | null
  /** The next opening today. Null once the last one has passed. */
  opensAt: string | null
  /** Today's hours in order. A split day has more than one. */
  slots: HoursSlot[]
}

function minutesOf(value: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value)
  if (!match) return null
  return Number(match[1]) * 60 + Number(match[2])
}

function readDay(hours: OpeningHours, index: number): DayHours | null {
  const key = DAY_KEYS[((index % 7) + 7) % 7]
  return hours[key] ?? hours[key.toUpperCase()] ?? null
}

/** Older venues only carry `opens` and `closes`, which describe a single slot. */
function slotsOf(day: DayHours | null): HoursSlot[] {
  if (!day || day.closed) return []
  const slots = day.slots?.length
    ? day.slots
    : day.opens && day.closes
      ? [{ opens: day.opens, closes: day.closes }]
      : []
  return slots
    .filter((slot) => minutesOf(slot.opens) !== null && minutesOf(slot.closes) !== null)
    .sort((left, right) => left.opens.localeCompare(right.opens))
}

/**
 * Whether the venue is serving right now, in the diner's own clock.
 *
 * Handles a window that runs past midnight (a bar open 18:00 to 01:00 is still
 * open at 00:30) by also testing yesterday's slots.
 */
export function serviceWindow(hours: OpeningHours | null, now = new Date()): ServiceWindow {
  if (!hours || Object.keys(hours).length === 0) {
    return { open: null, closesAt: null, opensAt: null, slots: [] }
  }

  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  const slots = slotsOf(readDay(hours, now.getDay()))
  const overnight = (slot: HoursSlot) => minutesOf(slot.closes)! <= minutesOf(slot.opens)!

  const current =
    slotsOf(readDay(hours, now.getDay() - 1)).find(
      (slot) => overnight(slot) && nowMinutes < minutesOf(slot.closes)!,
    ) ??
    slots.find(
      (slot) =>
        nowMinutes >= minutesOf(slot.opens)! &&
        (overnight(slot) || nowMinutes < minutesOf(slot.closes)!),
    )
  if (current) return { open: true, closesAt: current.closes, opensAt: null, slots }

  const next = slots.find((slot) => minutesOf(slot.opens)! > nowMinutes)
  return { open: false, closesAt: null, opensAt: next?.opens ?? null, slots }
}

/** "18:30" → "6:30 pm", using the diner's locale conventions where possible. */
export function formatClock(value: string | null): string {
  if (!value) return ''
  const minutes = minutesOf(value)
  if (minutes === null) return value
  const date = new Date()
  date.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0)
  return date
    .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    .toLowerCase()
}
