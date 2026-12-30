import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { isClerkEnabled } from '@/lib/auth/clerk'
import { useClerkSyncPending } from '@/lib/auth/clerk-sync-state'
import { consumeSessionReplaced } from '@/lib/auth/local-session'
import { postLoginPath } from '@/lib/auth/post-login'
import { useAuth } from '@/lib/auth/use-auth'

export function useLoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { isAuthenticated, user } = useAuth()
  const [sessionReplaced] = useState(() => consumeSessionReplaced())
  const [mode, setMode] = useState<'login' | 'register'>(() =>
    searchParams.get('mode') === 'register' ? 'register' : 'login',
  )

  useEffect(() => {
    if (isAuthenticated && user) navigate(postLoginPath(user), { replace: true })
  }, [isAuthenticated, user, navigate])

  return {
    mode,
    isRegister: mode === 'register',
    copy: mode === 'register' ? 'register' : 'signIn',
    clerkOn: isClerkEnabled(),
    /** Reached only if a guard bounced here while a sign-in was still completing. */
    syncing: useClerkSyncPending(),
    sessionReplaced,
    toggleMode: () => setMode((current) => (current === 'login' ? 'register' : 'login')),
  }
}
