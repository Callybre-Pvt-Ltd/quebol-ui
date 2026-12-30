import { Copy, Plus, X } from 'lucide-react'

import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { TextField } from '@/components/global/field'
import { IconButton } from '@/components/global/icon-button'
import { Notice } from '@/components/global/notice'
import { Switch } from '@/components/global/switch'
import { SectionForm } from '@/components/settings/section-form'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'
import { DAYS, closesNextDay } from '@/utils/settings/hours'

import { useHoursSection } from './helper'
import { Closure, DayName, DayRow, Days, Problem, Quiet, Slot, Slots, TimeInput } from './styled'

export function HoursSection(props: SectionProps) {
  const { t, form, errors, bar, week, problems, ...section } = useHoursSection(props)

  return (
    <SectionForm {...bar}>
      <Card title={t('hours.closureTitle')} hint={t('hours.closureHint')}>
        <Closure>
          <TextField
            type="datetime-local"
            label={t('hours.closedUntil')}
            error={errors.closedUntil?.message}
            {...form.register('closedUntil', { validate: section.inFuture })}
          />
          {section.closedUntil && (
            <Button type="button" variant="outline" onClick={section.clearClosure}>
              {t('hours.clear')}
            </Button>
          )}
        </Closure>
      </Card>
      <Card title={t('hours.title')} hint={t('hours.hint', { timezone: props.restaurant.timezone })}>
        <Days>
          {DAYS.map((day) => (
            <DayRow key={day}>
              <DayName>
                <Switch
                  hideLabel
                  checked={week[day].open}
                  label={t('hours.openToggle', { day: t(`hours.day.${day}`) })}
                  onChange={(open) => section.toggle(day, open)}
                />
                {t(`hours.day.${day}`)}
              </DayName>
              {week[day].open ? (
                <Slots>
                  {week[day].slots.map((slot, index) => (
                    <Slot key={index}>
                      <TimeInput
                        type="time"
                        aria-label={t('hours.opens', { day: t(`hours.day.${day}`) })}
                        value={slot.opens}
                        onChange={(event) => section.setSlot(day, index, { opens: event.target.value })}
                      />
                      {t('hours.to')}
                      <TimeInput
                        type="time"
                        aria-label={t('hours.closes', { day: t(`hours.day.${day}`) })}
                        value={slot.closes}
                        onChange={(event) => section.setSlot(day, index, { closes: event.target.value })}
                      />
                      {week[day].slots.length > 1 && (
                        <IconButton
                          type="button"
                          size="sm"
                          tone="ghost"
                          label={t('hours.removeSlot')}
                          icon={<X aria-hidden />}
                          onClick={() => section.removeSlot(day, index)}
                        />
                      )}
                      {closesNextDay(slot) && <span>{t('hours.nextDay')}</span>}
                    </Slot>
                  ))}
                  {problems[day] && <Problem role="alert">{t(`hours.${problems[day]}`)}</Problem>}
                </Slots>
              ) : (
                <Quiet>{t('hours.closed')}</Quiet>
              )}
              {week[day].open && (
                <Slot>
                  {section.canAdd(day) && (
                    <IconButton
                      type="button"
                      size="sm"
                      tone="ghost"
                      label={t('hours.addSlot')}
                      icon={<Plus aria-hidden />}
                      onClick={() => section.addSlot(day)}
                    />
                  )}
                  <IconButton
                    type="button"
                    size="sm"
                    tone="ghost"
                    label={t('hours.copy')}
                    icon={<Copy aria-hidden />}
                    onClick={() => section.copyToAll(day)}
                  />
                </Slot>
              )}
            </DayRow>
          ))}
        </Days>
        <Notice>{t('hours.info')}</Notice>
      </Card>
    </SectionForm>
  )
}
