import i18n from '@/i18n'
import { ApiRequestError } from '@/lib/api/client'

/**
 * What to put in front of somebody when a request fails.
 *
 * Resolution order, and the reason for it:
 *
 * 1. **The error's code, translated.** The API answers with a stable domain code
 *    (`SCAN_REQUIRED`, `TABLE_OCCUPIED`, …) next to its prose. Translating the
 *    code is what lets the app speak the reader's language and lets the copy be
 *    edited without a backend deploy.
 * 2. **The server's own message.** Written for people rather than for logs, so it
 *    is a far better last resort than a shrug — and it covers any code added on
 *    the backend before the copy lands here.
 * 3. **A generic line**, localized, for the errors that carry nothing useful.
 *
 * The signature is unchanged from when this only ever returned `error.message`,
 * so every existing call site keeps working.
 */
export function errorMessage(error: unknown, fallback?: string): string {
  if (error instanceof ApiRequestError && error.code) {
    const translated = codeMessage(error.code)
    if (translated) return translated
  }
  if (error instanceof Error && error.message) return error.message
  return fallback ?? i18n.t('states.error', { ns: 'common' })
}

/** Our wording for an API error code, or '' when there is none. */
function codeMessage(code: string): string {
  return i18n.t(`errors.${code}`, { ns: 'common', defaultValue: '' })
}

/**
 * The same resolution for a failure that arrives as data rather than as a
 * thrown request — a background job reporting why it stopped.
 */
export function jobErrorMessage(
  code: string | null | undefined,
  message: string | null | undefined,
  fallback: string,
): string {
  return (code && codeMessage(code)) || message || fallback
}
