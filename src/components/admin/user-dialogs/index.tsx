import { useTranslation } from 'react-i18next'

import { ConfirmAction } from '@/components/admin/confirm-action'

import { POWERS, USER_CHANGES } from './helper'
import type { OpenUserDialog } from './helper'
import { Powers } from './styled'

export function UserDialogs({
  dialog,
  onClose,
}: {
  dialog: OpenUserDialog | null
  onClose: () => void
}) {
  const { t } = useTranslation('admin')
  if (!dialog) return null
  const { kind, user } = dialog
  const change = USER_CHANGES[kind]
  const name = user.fullName
  const backToWaitlist = kind === 'unlock' && user.approvalStatus === 'WAITLIST'
  return (
    <ConfirmAction
      title={t(`userAction.${kind}Title`, { name })}
      message={backToWaitlist ? t('userAction.unlockWaitingBody') : t(`userAction.${kind}Body`)}
      confirmLabel={t(`userAction.${kind}`)}
      confirmVariant={change.danger ? 'danger' : 'primary'}
      reason={change.reason}
      done={t(`userAction.${kind}Done`, { name })}
      run={(reason) => change.run(user.id, reason)}
      onClose={onClose}
    >
      {kind === 'promote' && (
        <Powers>
          {POWERS.map((power) => (
            <li key={power}>{t(`userAction.powers.${power}`)}</li>
          ))}
        </Powers>
      )}
    </ConfirmAction>
  )
}
