import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'

import { authApi } from '@/lib/api/auth'
import { postLoginPath } from '@/lib/auth/post-login'
import { adoptUser } from '@/lib/auth/session-sync'
import { errorMessage } from '@/utils/error-message'

export function usePhonePage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const form = useForm<{ phone: string }>({ defaultValues: { phone: '' } })

  const save = useMutation({
    mutationFn: (phone: string) => authApi.updateMe({ phone }),
    onSuccess: (user) => {
      adoptUser(queryClient, user)
      navigate(postLoginPath(user), { replace: true })
    },
  })

  return {
    form,
    onSubmit: form.handleSubmit((values) => save.mutate(values.phone.trim())),
    saving: save.isPending,
    failed: save.isError,
    error: save.isError ? errorMessage(save.error) : '',
  }
}
