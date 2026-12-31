/**
 * The referral code a visitor arrived with, held until they create a venue.
 *
 * Signing up goes through Clerk and a phone check, so the `?ref=` on the landing
 * URL is long gone by the time the setup form submits. Storage can be blocked;
 * losing a referral then is acceptable, breaking signup is not.
 */
const KEY = 'quebol.referral'
const PARAM = 'ref'
const CODE_PATTERN = /^[A-Z0-9]{4,12}$/

export function captureReferral(search: string): void {
  const code = new URLSearchParams(search).get(PARAM)?.trim().toUpperCase()
  if (!code || !CODE_PATTERN.test(code)) return
  try {
    localStorage.setItem(KEY, code)
  } catch {
    // Storage blocked — the visitor can still sign up, just uncredited.
  }
}

export function readReferral(): string | undefined {
  try {
    return localStorage.getItem(KEY) ?? undefined
  } catch {
    return undefined
  }
}

export function clearReferral(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // Nothing to clear.
  }
}

export function referralLink(code: string): string {
  return `${window.location.origin}/?${PARAM}=${encodeURIComponent(code)}`
}
