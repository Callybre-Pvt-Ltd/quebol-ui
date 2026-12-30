import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useAdminRefresh } from '@/hooks/admin/use-admin-refresh/helper'
import { adminApi } from '@/lib/api/admin'
import { toast } from '@/lib/notify/toast'
import type { AdminSupportRequest } from '@/types/admin'
import { SUPPORT_STATUSES } from '@/types/support'
import type { SupportStatus } from '@/types/support'
import { errorMessage } from '@/utils/error-message'

export function useSupportThread(request: AdminSupportRequest, onClose: () => void) {
  const { t } = useTranslation('admin')
  const refresh = useAdminRefresh()
  const [reply, setReply] = useState(request.reply ?? '')
  const [status, setStatus] = useState<SupportStatus>(request.status)
  const text = reply.trim()
  const replyChanged = text !== (request.reply ?? '')

  const save = useMutation({
    mutationFn: () =>
      adminApi.updateSupportRequest(request.id, {
        ...(status !== request.status && { status }),
        // An emptied reply is taken back rather than saved as nothing.
        ...(replyChanged && { reply: text || null }),
      }),
    onSuccess: () => {
      refresh()
      toast.success(replyChanged && text ? t('support.replySent') : t('support.saved'))
      onClose()
    },
  })

  return {
    reply,
    setReply,
    status,
    setStatus,
    statuses: SUPPORT_STATUSES.map((value) => ({ value, label: t(`support.status.${value}`) })),
    changed: replyChanged || status !== request.status,
    submitLabel: replyChanged && text ? t('support.sendReply') : t('support.save'),
    busy: save.isPending,
    error: save.isError ? errorMessage(save.error, t('support.failed')) : '',
    submit: (event: FormEvent) => {
      event.preventDefault()
      save.mutate()
    },
  }
}
