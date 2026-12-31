import { useCallback, useMemo, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useDashboardContext } from '@/hooks/dashboard/context'
import { authApi } from '@/lib/api/auth'
import { queryKeys } from '@/lib/query/keys'
import { errorMessage } from '@/utils/error-message'
import type { PendingInvite, UserRole } from '@/types/auth'
import { withRow } from '@/utils/rows'

/**
 * Roles an owner can hand out.
 *
 * OWNER is deliberately absent: a second owner is a rare, high-consequence
 * change, and the backend refuses it from a manager anyway. Keeping it out of
 * the picker means the common case stays a three-way choice.
 */
export const INVITABLE_ROLES: readonly UserRole[] = ['MANAGER', 'RECEPTION', 'KITCHEN']

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export interface InviteFormState {
  email: string
  fullName: string
  role: UserRole
}

const EMPTY: InviteFormState = { email: '', fullName: '', role: 'RECEPTION' }

export function useInviteMember(onDone: () => void) {
  const { t } = useTranslation('dashboard')
  const queryClient = useQueryClient()
  const { restaurant } = useDashboardContext()
  const restaurantId = restaurant?.id ?? ''
  const [form, setForm] = useState<InviteFormState>(EMPTY)
  const [touched, setTouched] = useState(false)

  const emailError = useMemo(() => {
    if (!touched) return ''
    if (!form.email.trim()) return t('team.errors.emailRequired')
    if (!EMAIL_PATTERN.test(form.email.trim())) return t('team.errors.emailInvalid')
    return ''
  }, [form.email, touched, t])

  const nameError = useMemo(() => {
    if (!touched) return ''
    return form.fullName.trim() ? '' : t('team.errors.nameRequired')
  }, [form.fullName, touched, t])

  const mutation = useMutation({
    mutationFn: () =>
      authApi.inviteStaff(
        {
          email: form.email.trim(),
          fullName: form.fullName.trim(),
          role: form.role,
        },
        restaurantId,
      ),
    onSuccess: (invite) => {
      queryClient.setQueryData<PendingInvite[]>(queryKeys.pendingInvites(restaurantId), (rows) =>
        withRow(rows, invite),
      )
      void queryClient.invalidateQueries({ queryKey: queryKeys.staff(restaurantId) })
      void queryClient.invalidateQueries({ queryKey: queryKeys.pendingInvites(restaurantId) })
      setForm(EMPTY)
      setTouched(false)
      onDone()
    },
  })

  const submit = useCallback(() => {
    setTouched(true)
    const emailOk = EMAIL_PATTERN.test(form.email.trim())
    if (!emailOk || !form.fullName.trim()) return
    mutation.mutate()
  }, [form, mutation])

  const reset = useCallback(() => {
    setForm(EMPTY)
    setTouched(false)
    mutation.reset()
  }, [mutation])

  return {
    form,
    setField: <K extends keyof InviteFormState>(key: K, value: InviteFormState[K]) =>
      setForm((current) => ({ ...current, [key]: value })),
    emailError,
    nameError,
    submit,
    reset,
    sending: mutation.isPending,
    serverError: mutation.isError ? errorMessage(mutation.error) : '',
  }
}
