import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { oneOf } from '@/hooks/admin/use-list-params/helper'
import { supportApi } from '@/lib/api/support'
import { toast } from '@/lib/notify/toast'
import { queryKeys } from '@/lib/query/keys'
import { SUPPORT_CATEGORIES } from '@/types/support'
import type { SupportCategory, SupportRequest } from '@/types/support'
import { errorMessage } from '@/utils/error-message'

const SUBJECT_MIN = 3
const MESSAGE_MIN = 5

export function useRequestForm(restaurantId: string, onClose: () => void) {
  const { t } = useTranslation('admin')
  const queryClient = useQueryClient()
  const [category, setCategory] = useState<SupportCategory>('ORDERS')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [asked, setAsked] = useState(false)
  const shortSubject = subject.trim().length < SUBJECT_MIN
  const shortMessage = message.trim().length < MESSAGE_MIN

  const send = useMutation({
    mutationFn: () =>
      supportApi.create(restaurantId, {
        category,
        subject: subject.trim(),
        message: message.trim(),
      }),
    onSuccess: (sent) => {
      queryClient.setQueryData<SupportRequest[]>(queryKeys.supportRequests(restaurantId), (rows) => [
        sent,
        ...(rows ?? []),
      ])
      void queryClient.invalidateQueries({ queryKey: queryKeys.supportRequests(restaurantId) })
      toast.success(t('help.form.sent'))
      onClose()
    },
  })

  return {
    category,
    setCategory: (value: string) =>
      setCategory(oneOf(value, SUPPORT_CATEGORIES) ?? 'OTHER'),
    categories: SUPPORT_CATEGORIES.map((value) => ({
      value,
      label: t(`support.category.${value}`),
    })),
    subject,
    setSubject,
    subjectError: asked && shortSubject ? t('help.form.subjectError') : undefined,
    message,
    setMessage,
    messageError: asked && shortMessage ? t('help.form.messageError') : undefined,
    busy: send.isPending,
    error: send.isError ? errorMessage(send.error, t('help.form.failed')) : '',
    submit: (event: FormEvent) => {
      event.preventDefault()
      setAsked(true)
      if (!shortSubject && !shortMessage) send.mutate()
    },
  }
}
