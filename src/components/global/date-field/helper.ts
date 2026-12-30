import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'

/** What the picker shows. Day granularity — offers run in whole days. */
export const DATE_FORMAT = 'DD MMM YYYY'

export function toDayValue(iso: string): Dayjs | null {
  if (!iso) return null
  const parsed = dayjs(iso)
  return parsed.isValid() ? parsed : null
}

/**
 * An offer window is read in whole days, so a start is the first moment of its
 * day and an end is the last. Picking "31 Oct" as the end and having the offer
 * die at midnight that morning is the bug this avoids.
 */
export function fromDayValue(value: Dayjs | null, edge: 'start' | 'end'): string {
  if (!value) return ''
  const moment = edge === 'start' ? value.startOf('day') : value.endOf('day')
  return moment.toISOString()
}
