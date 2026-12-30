import { useTranslation } from 'react-i18next'

import { OrderingNotice } from '@/components/customer/ordering-notice'
import { VenueHero } from '@/components/customer/venue-hero'
import { Button } from '@/components/global/button'
import { TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'
import { Segmented } from '@/components/global/segmented'

import { useGuestWelcome } from './helper'
import type { GuestWelcomeProps } from './helper'
import { Form, Heading, Hint, Panel, Screen, Title } from './styled'

/**
 * Arrival screen for a diner who just scanned a table or room QR.
 *
 * The venue leads, because they need to see they are in the right place. Then we
 * ask for a name so the kitchen knows who ordered. Deliberately a page, not a
 * dialog: nothing is being interrupted.
 */
export function GuestWelcome(props: GuestWelcomeProps) {
  const { restaurant, block, locationLabel, roomNumber } = props
  const { t } = useTranslation('guest')
  const form = useGuestWelcome(props)
  const parcel = form.mode === 'PARCEL'

  return (
    <Screen>
      <VenueHero restaurant={restaurant} tableLabel={locationLabel} />

      <Panel>
        {block && <OrderingNotice block={block} />}
        <Form onSubmit={form.onSubmit} noValidate>
          {form.modeOptions.length > 1 && (
            <Segmented
              label={t('mode.label')}
              value={form.mode}
              options={form.modeOptions}
              onChange={form.setMode}
            />
          )}
          <Heading>
            <Title>{t(parcel ? 'mode.parcelTitle' : 'welcome.title')}</Title>
            <Hint>{t(parcel ? 'mode.parcelHint' : 'welcome.hint')}</Hint>
          </Heading>
          {!parcel && (
            <>
          <TextField
            label={t('welcome.name')}
            placeholder={t('welcome.namePlaceholder')}
            autoComplete="name"
            maxLength={120}
            value={form.name}
            error={form.nameError ? t('welcome.nameRequired') : undefined}
            onChange={(event) => form.setName(event.target.value)}
          />
          <TextField
            label={t('welcome.contact')}
            placeholder={t('welcome.contactPlaceholder')}
            hint={t('welcome.contactHint')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={32}
            value={form.contactNumber}
            onChange={(event) => form.setContactNumber(event.target.value)}
          />
            </>
          )}
          {form.failed && (
            <Notice tone="danger">
              {form.occupied
                ? t(roomNumber ? 'welcome.roomOccupiedHint' : 'welcome.tableOccupiedHint')
                : form.failed}
            </Notice>
          )}
          <Button type="submit" size="lg" fullWidth loading={form.submitting}>
            {t(parcel ? 'mode.parcelStart' : 'welcome.start')}
          </Button>
        </Form>
      </Panel>
    </Screen>
  )
}
