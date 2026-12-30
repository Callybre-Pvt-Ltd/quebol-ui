import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'
import type { ButtonSize, ButtonVariant } from '@/components/global/button/styled'
import { ConfirmDialog } from '@/components/global/confirm-dialog'

import { useDeleteAccountConfirm } from './helper'
import { ErrorText, Root } from './styled'

interface DeleteAccountButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

export function DeleteAccountButton({
  variant = 'danger',
  size,
  fullWidth,
}: DeleteAccountButtonProps) {
  const { t } = useTranslation('dashboard')
  const deletion = useDeleteAccountConfirm()

  return (
    <Root>
      <Button
        type="button"
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        onClick={deletion.ask}
      >
        {t('settings.deleteAccount')}
      </Button>
      {deletion.error && <ErrorText>{deletion.error}</ErrorText>}
      <ConfirmDialog
        open={deletion.open}
        title={t('settings.deleteAccountConfirmTitle')}
        message={t('settings.deleteAccountConfirm')}
        confirmLabel={t('settings.deleteAccount')}
        confirmVariant="danger"
        loading={deletion.pending}
        onClose={deletion.close}
        onConfirm={deletion.confirm}
      />
    </Root>
  )
}
