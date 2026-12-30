import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import type { ButtonVariant } from '@/components/global/button/styled'
import { ConfirmDialog } from '@/components/global/confirm-dialog'
import { TextArea, TextField } from '@/components/global/field'
import { Notice } from '@/components/global/notice'

import { useConfirmAction } from './helper'

export interface ConfirmActionProps {
  title: string
  message: string
  confirmLabel: string
  confirmVariant?: ButtonVariant
  /** Asks why, for changes that are recorded with their reason. */
  reason?: 'required' | 'optional'
  /** Has to be typed out first, for a change that reaches every restaurant at once. */
  word?: string
  /** Said once it has worked. */
  done: string
  run: (reason: string) => Promise<unknown>
  onClose: () => void
  children?: ReactNode
}

/** One change to a venue, a person or the platform: ask, do it, say so. */
export function ConfirmAction({
  title,
  message,
  confirmLabel,
  confirmVariant = 'primary',
  reason,
  word,
  done,
  run,
  onClose,
  children,
}: ConfirmActionProps) {
  const { t } = useTranslation('admin')
  const state = useConfirmAction({ run, done, reasonRequired: reason === 'required', word, onClose })
  return (
    <ConfirmDialog
      open
      title={title}
      message={message}
      confirmLabel={confirmLabel}
      confirmVariant={confirmVariant}
      loading={state.busy}
      onClose={onClose}
      onConfirm={state.confirm}
    >
      {children}
      {reason && (
        <TextArea
          label={reason === 'required' ? t('reason') : t('reasonOptional')}
          hint={t('reasonHint')}
          error={state.reasonError}
          rows={2}
          maxLength={300}
          value={state.reason}
          onChange={(event) => state.setReason(event.target.value)}
        />
      )}
      {word && (
        <TextField
          label={t('typeWord', { word })}
          error={state.typedError}
          autoComplete="off"
          value={state.typed}
          onChange={(event) => state.setTyped(event.target.value)}
        />
      )}
      {state.error && <Notice tone="danger">{state.error}</Notice>}
    </ConfirmDialog>
  )
}
