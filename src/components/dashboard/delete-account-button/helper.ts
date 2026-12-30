import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { authApi } from '@/lib/api/auth'
import { staffSignOut } from '@/lib/auth/staff-sign-out'
import { errorMessage } from '@/utils/error-message'

export function useDeleteAccountConfirm() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const close = () => {
    if (pending) return
    setOpen(false)
    setError(null)
  }

  const confirm = async () => {
    setPending(true)
    setError(null)
    try {
      await authApi.deleteAccount()
      await staffSignOut()
      navigate('/', { replace: true })
    } catch (cause) {
      setError(errorMessage(cause))
      setPending(false)
    }
  }

  return {
    open,
    pending,
    error,
    ask: () => {
      setError(null)
      setOpen(true)
    },
    close,
    confirm,
  }
}
