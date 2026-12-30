import { PublishBar } from '@/components/dashboard/publish-bar'
import { VenueScreen } from '@/components/dashboard/venue-screen'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { PageHeader } from '@/components/global/page-header'
import { Select } from '@/components/global/select'
import { AccountSection } from '@/components/settings/account-section'
import { AlertsSection } from '@/components/settings/alerts-section'
import { BrandingSection } from '@/components/settings/branding-section'
import { ChargesSection } from '@/components/settings/charges-section'
import { HoursSection } from '@/components/settings/hours-section'
import { LocationSection } from '@/components/settings/location-section'
import { OrderingSection } from '@/components/settings/ordering-section'
import { ParcelSection } from '@/components/settings/parcel-section'
import { ProfileSection } from '@/components/settings/profile-section'
import type { Restaurant } from '@/types/restaurant'

import { useSettingsPage } from './helper'
import { Layout, Nav, NavItem, Page, PhonePicker } from './styled'

export function SettingsPage() {
  return (
    <VenueScreen cards={2}>
      {(restaurant) => <SettingsBody key={restaurant.id} restaurant={restaurant} />}
    </VenueScreen>
  )
}

function SettingsBody({ restaurant }: { restaurant: Restaurant }) {
  const { t, section, sections, choose, setDirty, leaving, stay, leave } = useSettingsPage()
  const form = { restaurant, onDirty: setDirty }

  return (
    <Page>
      <PageHeader title={t('title')} hint={t('hint')} />
      <PublishBar restaurantId={restaurant.id} slug={restaurant.slug} />
      <Layout>
        <PhonePicker>
          <Select
            value={section}
            options={sections.map((entry) => ({ value: entry.key, label: entry.label }))}
            onChange={choose}
          />
        </PhonePicker>
        <Nav aria-label={t('sections')}>
          {sections.map((entry) => (
            <NavItem
              key={entry.key}
              type="button"
              aria-current={entry.key === section ? 'page' : undefined}
              $active={entry.key === section}
              onClick={() => choose(entry.key)}
            >
              <entry.icon aria-hidden />
              {entry.label}
            </NavItem>
          ))}
        </Nav>
        {section === 'profile' && <ProfileSection {...form} />}
        {section === 'hours' && <HoursSection {...form} />}
        {section === 'parcel' && <ParcelSection restaurant={form.restaurant} />}
        {section === 'ordering' && <OrderingSection {...form} />}
        {section === 'charges' && <ChargesSection {...form} />}
        {section === 'location' && <LocationSection {...form} />}
        {section === 'branding' && <BrandingSection {...form} />}
        {section === 'alerts' && <AlertsSection restaurantId={restaurant.id} />}
        {section === 'account' && <AccountSection restaurant={restaurant} />}
      </Layout>
      <ConfirmDialog
        open={leaving}
        title={t('leaveTitle')}
        message={t('leaveMessage')}
        confirmLabel={t('leaveConfirm')}
        onClose={stay}
        onConfirm={leave}
      />
    </Page>
  )
}
