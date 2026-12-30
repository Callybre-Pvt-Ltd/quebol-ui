import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { authApi } from '@/lib/api/auth'
import { postLoginPath } from '@/lib/auth/post-login'
import { adoptSession } from '@/lib/auth/session-sync'
import type { AuthResult, LoginPayload, RegisterPayload } from '@/types/auth'
import { errorMessage } from '@/utils/error-message'

/** Sign-in against our own accounts, used when Clerk is not configured. */
export function usePasswordAuth() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [searchParams] = useSearchParams()
  const initialEmail = searchParams.get('email') ?? ''

  const loginForm = useForm<LoginPayload>({
    defaultValues: { email: initialEmail, password: '' },
  })
  const registerForm = useForm<RegisterPayload>({
    defaultValues: { ownerName: '', email: initialEmail, phone: '', password: '' },
  })

  const enter = (result: AuthResult) => {
    adoptSession(queryClient, result.user, result.tokens)
    navigate(postLoginPath(result.user), { replace: true })
  }

  const login = useMutation({
    mutationFn: (values: LoginPayload) => authApi.login(values),
    onSuccess: enter,
  })
  const register = useMutation({
    mutationFn: (values: RegisterPayload) => authApi.register(values),
    onSuccess: enter,
  })

  return {
    loginForm,
    registerForm,
    onLogin: loginForm.handleSubmit((values) => login.mutate(values)),
    onRegister: registerForm.handleSubmit((values) => register.mutate(values)),
    loginPending: login.isPending,
    registerPending: register.isPending,
    loginFailed: login.isError,
    loginError: login.isError ? errorMessage(login.error) : '',
    registerFailed: register.isError,
    registerError: register.isError ? errorMessage(register.error) : '',
  }
}
