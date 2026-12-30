import { Card } from '@/components/global/card'
import { TextField } from '@/components/global/field'
import { SectionForm } from '@/components/settings/section-form'
import { Fields, Pair } from '@/components/settings/section-form/styled'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'

import { useChargesSection } from './helper'
import { Example, Three } from './styled'

export function ChargesSection(props: SectionProps) {
  const { t, form, errors, bar, ...section } = useChargesSection(props)

  return (
    <SectionForm {...bar}>
      <Card title={t('charges.title')} hint={t('charges.hint')}>
        <Fields>
          <Three>
            <TextField
              label={t('charges.taxLabel')}
              maxLength={24}
              error={errors.taxLabel?.message}
              {...form.register('taxLabel', { validate: section.notBlank })}
            />
            <TextField
              label={t('charges.tax')}
              inputMode="decimal"
              error={errors.taxPercent?.message}
              {...form.register('taxPercent', { validate: section.validPercent })}
            />
            <TextField
              label={t('charges.service')}
              inputMode="decimal"
              error={errors.serviceChargePercent?.message}
              {...form.register('serviceChargePercent', { validate: section.validPercent })}
            />
          </Three>
          <Example>
            <h3>{section.exampleTitle}</h3>
            {section.example.map((line) => (
              <p key={line.key}>
                <span>{line.label}</span>
                <span>{line.value}</span>
              </p>
            ))}
          </Example>
        </Fields>
      </Card>
      <Card title={t('charges.upiTitle')} hint={t('charges.upiHint')}>
        <Pair>
          <TextField label={t('charges.upiVpa')} maxLength={120} {...form.register('upiVpa')} />
          <TextField label={t('charges.upiName')} maxLength={120} {...form.register('upiPayeeName')} />
        </Pair>
      </Card>
    </SectionForm>
  )
}
