import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { RowActions } from '@/components/admin/row-actions'
import { Muted, Name } from '@/components/admin/shared/styled'
import { VenueStatus } from '@/components/admin/venue-status'
import { DataTable } from '@/components/global/data-table'
import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import type { AdminVenue } from '@/types/admin'
import { formatCount } from '@/utils/admin/format'
import { formatDate } from '@/utils/format'

export function VenueTable({
  venues,
  loading,
  empty,
  items,
  onPick,
}: {
  venues: AdminVenue[]
  loading: boolean
  empty: ReactNode
  items: (venue: AdminVenue) => ActionMenuItem[]
  onPick: (id: string, venue: AdminVenue) => void
}) {
  const { t } = useTranslation('admin')
  return (
    <DataTable
      label={t('venues.title')}
      rows={venues}
      loading={loading}
      empty={empty}
      rowKey={(venue) => venue.id}
      onRowClick={(venue) => onPick('view', venue)}
      columns={[
        {
          key: 'venue',
          header: t('venues.column.venue'),
          primary: true,
          render: (venue) => (
            <>
              <Name>{venue.name}</Name>
              <Muted>{t(`kind.${venue.venueKind}`)}</Muted>
            </>
          ),
        },
        {
          key: 'status',
          header: t('venues.column.status'),
          render: (venue) => <VenueStatus venue={venue} />,
        },
        {
          key: 'owner',
          header: t('venues.column.owner'),
          render: (venue) => (
            <span>
              {venue.ownerName ?? t('venues.noOwner')}
              {venue.ownerEmail && <Muted>{venue.ownerEmail}</Muted>}
            </span>
          ),
        },
        {
          key: 'orders',
          header: t('venues.column.orders'),
          align: 'right',
          render: (venue) => formatCount(venue.ordersLast30),
        },
        {
          key: 'created',
          header: t('venues.column.created'),
          render: (venue) => (venue.createdAt ? formatDate(venue.createdAt) : t('notSet')),
        },
        {
          key: 'actions',
          header: '',
          align: 'right',
          width: '56px',
          render: (venue) => (
            <RowActions
              label={t('actionsFor', { name: venue.name })}
              items={items(venue)}
              onPick={(id) => onPick(id, venue)}
            />
          ),
        },
      ]}
    />
  )
}
