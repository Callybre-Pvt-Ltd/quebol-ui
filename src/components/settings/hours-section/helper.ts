import { useWatch } from 'react-hook-form'

import { useSectionForm } from '@/hooks/settings/use-section-form/helper'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'
import type { HoursSlot, Restaurant } from '@/types/restaurant'
import { DAYS, MAX_SLOTS, readWeek, slotProblem, toLocalInput, writeWeek } from '@/utils/settings/hours'
import type { Day, WeekHours } from '@/utils/settings/hours'

interface HoursValues {
  week: WeekHours
  closedUntil: string
}

const read = (restaurant: Restaurant): HoursValues => ({
  week: readWeek(restaurant.openingHours),
  closedUntil: toLocalInput(restaurant.closedUntil),
})

const toPatch = (values: HoursValues): Partial<Restaurant> => ({
  openingHours: writeWeek(values.week),
  closedUntil: values.closedUntil ? new Date(values.closedUntil).toISOString() : null,
})

export function useHoursSection(props: SectionProps) {
  const section = useSectionForm(props, read, toPatch)
  const { form, t, bar } = section
  const [week, closedUntil] = useWatch({ control: form.control, name: ['week', 'closedUntil'] })

  const setDay = (day: Day, next: Partial<WeekHours[Day]>) =>
    form.setValue('week', { ...week, [day]: { ...week[day], ...next } }, { shouldDirty: true })
  const problems = Object.fromEntries(
    DAYS.map((day) => [day, week[day].open ? slotProblem(week[day].slots) : null]),
  ) as Record<Day, ReturnType<typeof slotProblem>>

  return {
    ...section,
    bar: {
      ...bar,
      onSubmit: (event: Parameters<typeof bar.onSubmit>[0]) => {
        if (Object.values(problems).some(Boolean)) {
          event?.preventDefault()
          return Promise.resolve()
        }
        return bar.onSubmit(event)
      },
    },
    week,
    problems,
    closedUntil,
    clearClosure: () => form.setValue('closedUntil', '', { shouldDirty: true, shouldValidate: true }),
    inFuture: (value: string, values: HoursValues) =>
      !value ||
      value === toLocalInput(props.restaurant.closedUntil) ||
      new Date(values.closedUntil).getTime() > Date.now() ||
      t('hours.closurePast'),
    toggle: (day: Day, open: boolean) => setDay(day, { open }),
    setSlot: (day: Day, index: number, change: Partial<HoursSlot>) =>
      setDay(day, {
        slots: week[day].slots.map((slot, at) => (at === index ? { ...slot, ...change } : slot)),
      }),
    addSlot: (day: Day) => setDay(day, { slots: [...week[day].slots, { opens: '', closes: '' }] }),
    removeSlot: (day: Day, index: number) =>
      setDay(day, { slots: week[day].slots.filter((_, at) => at !== index) }),
    canAdd: (day: Day) => week[day].slots.length < MAX_SLOTS,
    copyToAll: (day: Day) =>
      form.setValue(
        'week',
        Object.fromEntries(
          DAYS.map((target) => [
            target,
            { open: week[day].open, slots: week[day].slots.map((slot) => ({ ...slot })) },
          ]),
        ) as WeekHours,
        { shouldDirty: true },
      ),
  }
}
