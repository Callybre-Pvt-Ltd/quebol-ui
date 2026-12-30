import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useAdminRefresh } from '@/hooks/admin/use-admin-refresh/helper'
import { ApiRequestError } from '@/lib/api/client'
import { toast } from '@/lib/notify/toast'
import { errorMessage } from '@/utils/error-message'

export const REASON_MIN = 5

export function useConfirmAction({
  run,
  done,
  reasonRequired,
  word,
  onClose,
}: {
  run: (reason: string) => Promise<unknown>
  done: string
  reasonRequired: boolean
  word?: string
  onClose: () => void
}) {
  const { t } = useTranslation('admin')
  const refresh = useAdminRefresh()
  const [reason, setReason] = useState('')
  const [asked, setAsked] = useState(false)
  const [typed, setTyped] = useState('')
  const wrongWord = Boolean(word) && typed.trim() !== word
  const missing = reasonRequired && reason.trim().length < REASON_MIN

  const action = useMutation({
    mutationFn: () => run(reason.trim()),
    onSuccess: () => {
      refresh()
      toast.success(done)
      onClose()
    },
  })

  const { error } = action
  return {
    reason,
    setReason,
    reasonError: asked && missing ? t('reasonRequired') : undefined,
    typed,
    setTyped,
    typedError: asked && wrongWord ? t('typeWordError', { word }) : undefined,
    busy: action.isPending,
    // The console words some refusals better than the shared copy does.
    error: action.isError
      ? t(`userAction.error.${error instanceof ApiRequestError ? error.code : ''}`, {
          defaultValue: errorMessage(error, t('venueAction.failed')),
        })
      : '',
    confirm: () => {
      setAsked(true)
      if (!missing && !wrongWord) action.mutate()
    },
  }
}
