import { Card } from '@/components/global/card'
import { TextArea, TextField } from '@/components/global/field'
import { Switch } from '@/components/global/switch'
import { SectionForm } from '@/components/settings/section-form'
import { Fields, Pair } from '@/components/settings/section-form/styled'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'

import { useOrderingSection } from './helper'

export function OrderingSection(props: SectionProps) {
  const { t, form, errors, bar, ...section } = useOrderingSection(props)

  return (
    <SectionForm {...bar}>
      <Card title={t('ordering.title')}>
        <Fields>
          <Switch
            checked={section.orderingEnabled}
            label={t('ordering.enabled')}
            hint={t('ordering.enabledHint')}
            onChange={section.setEnabled}
          />
          {!section.orderingEnabled && (
            <TextField
              label={t('ordering.pausedNote')}
              hint={t('ordering.pausedNoteHint')}
              maxLength={200}
              {...form.register('orderingPausedNote')}
            />
          )}
        </Fields>
      </Card>
      <Card title={t('ordering.rules')}>
        <Pair>
          <TextField
            label={t('ordering.minimum', { currency: props.restaurant.currency })}
            hint={t('ordering.minimumHint')}
            inputMode="decimal"
            error={errors.minOrderAmount?.message}
            {...form.register('minOrderAmount', { validate: section.validAmount })}
          />
          <TextField
            label={t('ordering.prep')}
            hint={t('ordering.prepHint')}
            inputMode="numeric"
            error={errors.defaultPrepMinutes?.message}
            {...form.register('defaultPrepMinutes', { validate: section.validPrep })}
          />
        </Pair>
      </Card>
      <Card title={t('ordering.guests')}>
        <Fields>
          <TextArea
            label={t('ordering.announcement')}
            hint={t('ordering.announcementHint')}
            rows={2}
            maxLength={280}
            {...form.register('announcement')}
          />
          <Switch
            checked={section.waiterCallEnabled}
            label={t('ordering.waiter')}
            hint={t('ordering.waiterHint')}
            onChange={section.setWaiter}
          />
        </Fields>
      </Card>
    </SectionForm>
  )
}
