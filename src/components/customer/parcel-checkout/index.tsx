import { useTranslation } from 'react-i18next'

import { Card } from '@/components/global/card'
import { FormField, TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import { Select } from '@/components/global/select'
import type { ParcelCheckoutState } from '@/hooks/customer/use-parcel-checkout/helper'

import { Fields, Hint } from './styled'

/** Who collects the parcel, and when. Only shows questions the venue actually requires. */
export function ParcelCheckout({ parcel }: { parcel: ParcelCheckoutState }) {
  const { t } = useTranslation('guest')
  const { rules } = parcel
  const label = (text: string, required?: boolean) =>
    required ? text : t('parcel.optional', { label: text })

  if (!parcel.needsQuestions && !rules?.pickupInstructions) {
    return null
  }

  return (
    <Card title={t('parcel.title')}>
      <Fields>
        {rules?.allowScheduled && (
          parcel.noTimes || parcel.failed ? (
            <Notice tone="warning">{t('parcel.noTimes')}</Notice>
          ) : (
            <FormField label={t('parcel.when')}><Select
              value={parcel.time}
              options={[{ value: '', label: t('parcel.choose') }, ...parcel.times]}
              onChange={parcel.setTime}
            /></FormField>
          )
        )}
        {parcel.prepMinutes !== null && (
          <Hint>{t('parcel.prep', { count: parcel.prepMinutes })}</Hint>
        )}
        {rules?.requireName && (
          <TextField
            label={label(t('welcome.name'), true)}
            autoComplete="name"
            maxLength={120}
            value={parcel.name}
            onChange={(event) => parcel.setName(event.target.value)}
          />
        )}
        {rules?.requirePhone && (
          <TextField
            label={label(t('parcel.phone'), true)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            value={parcel.phone}
            onChange={(event) => parcel.setPhone(event.target.value)}
          />
        )}
        {rules?.requireNote && (
          <TextField
            label={label(t('parcel.note'), true)}
            maxLength={300}
            value={parcel.note}
            onChange={(event) => parcel.setNote(event.target.value)}
          />
        )}
        {rules?.pickupInstructions && <Hint>{rules.pickupInstructions}</Hint>}
      </Fields>
    </Card>
  )
}
