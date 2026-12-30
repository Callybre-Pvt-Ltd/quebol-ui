import { useEffect, useState } from 'react'

/** Whole minutes left, refreshed often enough that the number is never far off. */
export function useMinutesLeft(expiresAt: string, onExpire: () => void): number {
  const [now, setNow] = useState(() => Date.now())
  const end = new Date(expiresAt).getTime()

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 15_000)
    return () => window.clearInterval(timer)
  }, [])

  const expired = now >= end
  useEffect(() => {
    if (expired) onExpire()
  }, [expired, onExpire])

  return Math.max(0, Math.ceil((end - now) / 60_000))
}
