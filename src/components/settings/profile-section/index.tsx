import { Card } from '@/components/global/card'
import { FormField, TextArea, TextField } from '@/components/global/field'
import { Select } from '@/components/global/select'
import { Switch } from '@/components/global/switch'
import { ImageField } from '@/components/settings/image-field'
import { SectionForm } from '@/components/settings/section-form'
import { Fields, Pair } from '@/components/settings/section-form/styled'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'

import { useProfileSection } from './helper'
import { Photos } from './styled'

export function ProfileSection(props: SectionProps) {
  const { t, form, errors, bar, ...section } = useProfileSection(props)

  return (
    <SectionForm {...bar}>
      <Card title={t('profile.title')} hint={t('profile.hint')}>
        <Fields>
          <Pair>
            <TextField
              label={t('profile.name')}
              maxLength={160}
              error={errors.name?.message}
              {...form.register('name', { validate: section.notBlank })}
            />
            <FormField label={t('profile.kind')}>
              <Select value={section.venueKind} options={section.kindOptions} onChange={section.setKind} />
            </FormField>
          </Pair>
          <TextField
            label={t('profile.cuisine')}
            hint={t('profile.cuisineHint')}
            maxLength={160}
            {...form.register('cuisine')}
          />
          <TextArea
            label={t('profile.description')}
            hint={t('profile.descriptionHint')}
            rows={3}
            maxLength={600}
            {...form.register('description')}
          />
          <Pair>
            <TextField
              label={t('profile.phone')}
              type="tel"
              maxLength={32}
              autoComplete="tel"
              {...form.register('phone')}
            />
            <TextField label={t('profile.address')} {...form.register('address')} />
          </Pair>
          <Switch
            checked={section.isPureVeg}
            label={t('profile.pureVeg')}
            hint={t('profile.pureVegHint')}
            onChange={section.setPureVeg}
          />
        </Fields>
      </Card>
      <Card title={t('profile.photos')} hint={t('profile.photosHint')}>
        <Photos>
          <ImageField restaurant={props.restaurant} kind="logo" />
          <ImageField restaurant={props.restaurant} kind="cover" />
        </Photos>
      </Card>
    </SectionForm>
  )
}
