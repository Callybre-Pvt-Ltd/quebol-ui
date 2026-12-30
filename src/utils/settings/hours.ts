import type { HoursSlot, OpeningHours } from '@/types/restaurant'

export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const
export type Day = (typeof DAYS)[number]
export type WeekHours = Record<Day, { open: boolean; slots: HoursSlot[] }>
export type SlotProblem = 'missing' | 'same' | 'overlap'

export const MAX_SLOTS = 4
const USUAL: HoursSlot = { opens: '11:00', closes: '23:00' }
const DAY_MINUTES = 24 * 60

export function readWeek(hours: OpeningHours | null): WeekHours {
  return Object.fromEntries(
    DAYS.map((day) => {
      const saved = hours?.[day] ?? hours?.[day.toUpperCase()]
      const slots = saved?.slots?.length
        ? saved.slots
        : saved?.opens && saved.closes
          ? [{ opens: saved.opens, closes: saved.closes }]
          : []
      return [
        day,
        {
          open: Boolean(saved) && !saved!.closed && slots.length > 0,
          slots: slots.length ? slots.map((slot) => ({ ...slot })) : [{ ...USUAL }],
        },
      ]
    }),
  ) as WeekHours
}

/** Null when no day is open, which means "not set" and shows guests nothing. */
export function writeWeek(week: WeekHours): OpeningHours | null {
  if (DAYS.every((day) => !week[day].open)) return null
  return Object.fromEntries(
    DAYS.map((day) => {
      const { open, slots } = week[day]
      const [first] = slots
      return [
        day,
        open
          ? { closed: false, opens: first.opens, closes: first.closes, slots }
          : { closed: true, opens: null, closes: null },
      ]
    }),
  )
}

function minutes(value: string): number {
  const [hour, minute] = value.split(':').map(Number)
  return hour * 60 + minute
}

/** A closing time at or before opening means the next morning. */
function range(slot: HoursSlot): [number, number] {
  const from = minutes(slot.opens)
  const to = minutes(slot.closes)
  return [from, to <= from ? to + DAY_MINUTES : to]
}

export function closesNextDay(slot: HoursSlot): boolean {
  return Boolean(slot.opens && slot.closes) && minutes(slot.closes) < minutes(slot.opens)
}

export function slotProblem(slots: ReadonlyArray<HoursSlot>): SlotProblem | null {
  if (slots.some((slot) => !slot.opens || !slot.closes)) return 'missing'
  if (slots.some((slot) => slot.opens === slot.closes)) return 'same'
  const ranges = slots.map(range).sort((a, b) => a[0] - b[0])
  return ranges.some(([from], index) => index > 0 && from < ranges[index - 1][1]) ? 'overlap' : null
}

/** The value a `datetime-local` input expects, in this device's time. */
export function toLocalInput(iso: string | null): string {
  if (!iso) return ''
  const date = new Date(iso)
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}
