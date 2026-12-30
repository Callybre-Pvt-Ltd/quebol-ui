import { useTranslation } from 'react-i18next'

import { AccessDialog } from '@/components/admin/access-dialog'
import { ConfirmAction } from '@/components/admin/confirm-action'
import { SupportDialog } from '@/components/admin/support-dialog'
import { VenueForm } from '@/components/admin/venue-form'

import { VENUE_CHANGES, isVenueChange } from './helper'
import type { OpenVenueDialog } from './helper'

export function VenueDialogs({
  dialog,
  onClose,
}: {
  dialog: OpenVenueDialog | null
  onClose: () => void
}) {
  const { t } = useTranslation('admin')
  if (!dialog) return null
  const { kind, venue } = dialog

  if (kind === 'support') return <SupportDialog venue={venue} onClose={onClose} />
  if (kind === 'access') return <AccessDialog venue={venue} onClose={onClose} />
  if (kind === 'edit') return <VenueForm venue={venue} onClose={onClose} />
  if (!isVenueChange(kind)) return null

  const change = VENUE_CHANGES[kind]
  const { name } = venue
  return (
    <ConfirmAction
      title={t(`venueAction.${kind}Title`, { name })}
      message={t(`venueAction.${kind}Body`)}
      confirmLabel={t(`venueAction.${kind}`)}
      confirmVariant={change.danger ? 'danger' : 'primary'}
      reason={change.reason}
      done={t(`venueAction.${kind}Done`, { name })}
      run={(reason) => change.run(venue.id, reason)}
      onClose={onClose}
    />
  )
}
