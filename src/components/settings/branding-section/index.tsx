import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { TextField } from '@/components/global/field'
import { SectionForm } from '@/components/settings/section-form'
import { Fields } from '@/components/settings/section-form/styled'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'

import { useBrandingSection } from './helper'
import { Add, Colour, Contrast, Dish, Picker, Preview, Split, Tab } from './styled'

const LINKS = [
  { name: 'mapsUrl', key: 'maps' },
  { name: 'instagramUrl', key: 'instagram' },
  { name: 'googleReviewUrl', key: 'review' },
] as const

export function BrandingSection(props: SectionProps) {
  const { t, form, errors, bar, brand, ...section } = useBrandingSection(props)

  return (
    <SectionForm {...bar}>
      <Card title={t('branding.colourTitle')} hint={t('branding.colourHint')}>
        <Split>
          <Fields>
            <Picker>
              <Colour
                type="color"
                aria-label={t('branding.colour')}
                value={section.colour}
                onChange={(event) => section.setColour(event.target.value)}
              />
              <TextField
                label={t('branding.hex')}
                maxLength={7}
                spellCheck={false}
                error={errors.primaryColor?.message}
                {...form.register('primaryColor', { validate: section.validHex })}
              />
            </Picker>
            {!section.isDefault && (
              <div>
                <Button type="button" variant="ghost" size="sm" onClick={section.reset}>
                  {t('branding.reset')}
                </Button>
              </div>
            )}
          </Fields>
          <Preview role="img" aria-label={t('branding.preview')}>
            <Tab $brand={brand}>{t('branding.previewTab')}</Tab>
            <Dish>
              <span>
                <strong>{t('branding.previewDish')}</strong>
                {t('branding.previewPrice')}
              </span>
              <Add $brand={brand}>{t('branding.previewAdd')}</Add>
            </Dish>
            <Contrast $weak={brand.onPrimaryWeak}>
              {brand.onPrimaryWeak ? t('branding.contrastWeak') : t('branding.contrast')}
            </Contrast>
          </Preview>
        </Split>
      </Card>
      <Card title={t('branding.linksTitle')} hint={t('branding.linksHint')}>
        <Fields>
          {LINKS.map((link) => (
            <TextField
              key={link.name}
              type="url"
              label={t(`branding.${link.key}`)}
              maxLength={500}
              error={errors[link.name]?.message}
              {...form.register(link.name, { validate: section.validLink })}
            />
          ))}
        </Fields>
      </Card>
    </SectionForm>
  )
}
