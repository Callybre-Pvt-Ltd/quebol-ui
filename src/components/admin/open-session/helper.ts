import { useNow } from '@/hooks/global/use-now/helper'
import type { SupportSession } from '@/types/platform'

/** The session until the moment it runs out, whatever the last answer said. */
export function useLiveSession(session: SupportSession | null): SupportSession | null {
  const now = useNow(15_000)
  if (!session || new Date(session.expiresAt).getTime() <= now) return null
  return session
}
