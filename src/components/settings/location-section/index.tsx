import { LocateFixed, Search } from 'lucide-react'

import { Button } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { FormField, TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'
import { Switch } from '@/components/global/switch'
import { SectionForm } from '@/components/settings/section-form'
import { Fields, Pair } from '@/components/settings/section-form/styled'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'

import { useLocationSection } from './helper'
import { Map, NoPin, Result, Results, SearchRow } from './styled'

export function LocationSection(props: SectionProps) {
  const { t, form, errors, bar, note, map, ...section } = useLocationSection(props)

  return (
    <SectionForm {...bar}>
      <Card title={t('location.pinTitle')}>
        <Fields>
          <SearchRow>
            <TextField
              label={t('location.search')}
              value={section.search}
              onChange={(event) => section.setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== 'Enter') return
                event.preventDefault()
                void section.find()
              }}
            />
            <Button
              type="button"
              variant="outline"
              loading={section.busy === 'search'}
              leftIcon={<Search aria-hidden />}
              onClick={() => void section.find()}
            >
              {t('location.searchAction')}
            </Button>
            <Button
              type="button"
              variant="ghost"
              loading={section.busy === 'locate'}
              leftIcon={<LocateFixed aria-hidden />}
              onClick={section.locate}
            >
              {t('location.use')}
            </Button>
          </SearchRow>
          {section.places.length > 0 && (
            <Results>
              {section.places.map((place) => (
                <Result
                  key={`${place.lat},${place.lon}`}
                  type="button"
                  onClick={() => section.pick(place)}
                >
                  {place.display_name}
                </Result>
              ))}
            </Results>
          )}
          {note && <Notice tone={note.tone}>{note.text}</Notice>}
          {map ? (
            <Map title={t('location.map')} src={map} loading="lazy" />
          ) : (
            <NoPin>{t('location.noPin')}</NoPin>
          )}
          <Pair>
            <TextField
              label={t('location.latitude')}
              inputMode="decimal"
              error={errors.latitude?.message}
              {...form.register('latitude', { validate: section.validCoordinate(90) })}
            />
            <TextField
              label={t('location.longitude')}
              inputMode="decimal"
              error={errors.longitude?.message}
              {...form.register('longitude', { validate: section.validCoordinate(180) })}
            />
          </Pair>
        </Fields>
      </Card>
      <Card title={t('location.title')} hint={t('location.hint')}>
        <Fields>
          <Switch
            checked={section.enabled}
            disabled={!section.pinned && !section.enabled}
            label={t('location.enforce')}
            hint={section.pinned ? t('location.enforceHint') : t('location.needPin')}
            onChange={section.setEnabled}
          />
          {section.enabled && (
            <FormField label={t('location.radius')}>
              <Segmented
                label={t('location.radius')}
                value={String(section.radius)}
                options={section.radiusOptions}
                onChange={section.setRadius}
              />
            </FormField>
          )}
        </Fields>
      </Card>
    </SectionForm>
  )
}
