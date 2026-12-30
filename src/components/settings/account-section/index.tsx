import { Copy, ExternalLink, Plus } from 'lucide-react'

import { DeleteAccountButton } from '@/components/dashboard/delete-account-button'
import { LogoutButton } from '@/components/dashboard/logout-confirm'
import { Badge } from '@/components/global/badge'
import { Button, ButtonLink } from '@/components/global/button'
import { Card } from '@/components/global/card'
import { AddVenue } from '@/components/settings/add-venue'
import type { Restaurant } from '@/types/restaurant'

import { useAccountSection } from './helper'
import { Address, Row, Stack, Venue, VenueName, Venues } from './styled'

export function AccountSection({ restaurant }: { restaurant: Restaurant }) {
  const { t, ...section } = useAccountSection(restaurant)

  return (
    <Stack>
      <Card title={t('account.linkTitle')} hint={t('account.linkHint')}>
        <Row>
          <Address>{section.link}</Address>
          <Button variant="outline" leftIcon={<Copy aria-hidden />} onClick={() => void section.copy()}>
            {t('account.copy')}
          </Button>
          <ButtonLink
            external
            variant="ghost"
            to={`/r/${restaurant.slug}`}
            leftIcon={<ExternalLink aria-hidden />}
          >
            {t('account.open')}
          </ButtonLink>
        </Row>
      </Card>
      <Card
        title={t('account.venuesTitle')}
        hint={t('account.venuesHint')}
        actions={
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Plus aria-hidden />}
            onClick={section.startAdding}
          >
            {t('account.add')}
          </Button>
        }
      >
        <Venues>
          {section.venues.map((venue) => (
            <Venue key={venue.id}>
              <VenueName>
                <strong>{venue.name}</strong>
                <span>{t(`kind.${venue.venueKind}`)}</span>
              </VenueName>
              {venue.id === restaurant.id ? (
                <Badge tone="success">{t('account.current')}</Badge>
              ) : (
                <Button variant="ghost" size="sm" onClick={() => section.open(venue.id)}>
                  {t('account.switch')}
                </Button>
              )}
            </Venue>
          ))}
        </Venues>
      </Card>
      <Card title={t('account.accountTitle')} hint={t('account.accountHint', { email: section.email })}>
        <Row>
          <LogoutButton size="sm" />
          <DeleteAccountButton size="sm" />
        </Row>
      </Card>
      {section.adding && <AddVenue onClose={section.stopAdding} />}
    </Stack>
  )
}
