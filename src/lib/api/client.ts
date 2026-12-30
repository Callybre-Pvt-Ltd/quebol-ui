import axios from 'axios'
import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios'

import { API_BASE } from '@/lib/api/origin'
import { connection } from '@/lib/offline/connection'
import { signOutClerk } from '@/lib/auth/clerk'
import { clearLocalSession, markSessionReplaced } from '@/lib/auth/local-session'
import { tokenStore } from '@/lib/auth/token-store'
import { currentGuestToken } from '@/lib/customer/guest-token'
import { getAccessToken, isSupabaseEnabled, signOut } from '@/lib/supabase/auth'
import type { Tokens } from '@/types/auth'

export { API_BASE }


export class ApiRequestError extends Error {
  code: string
  status: number
  details?: unknown

  constructor(code: string, message: string, status: number, details?: unknown) {
    super(message)
    this.name = 'ApiRequestError'
    this.code = code
    this.status = status
    this.details = details
  }
}

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const token = (await getAccessToken()) ?? tokenStore.getAccess()
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }
  // A diner proves who they are with the token their check-in minted, in a
  // header — never a path segment, so it stays out of history, referrers and
  // logs. Staff auth above is separate and unaffected.
  const guest = currentGuestToken()
  if (guest) {
    config.headers.set('X-Guest-Session', guest)
  }
  if (config.data instanceof FormData) {
    config.headers.delete('Content-Type')
  }
  return config
})

let refreshing: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = tokenStore.getRefresh()
  if (!refreshToken) return null
  try {
    const { data } = await axios.post<Tokens>(`${API_BASE}/auth/refresh`, {
      refreshToken,
    })
    tokenStore.setTokens(data)
    return data.accessToken
  } catch {
    clearLocalSession()
    window.dispatchEvent(new CustomEvent('quebol:unauthorized'))
    return null
  }
}

api.interceptors.response.use(
  (response) => {
    // Real traffic is the best reachability signal there is: if this came back,
    // the server is reachable, and no separate health probe has to prove it.
    connection.report(true)
    return response
  },
  async (error: AxiosError<{ error?: { code: string; message: string; details?: unknown } }>) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined
    const status = error.response?.status ?? 0
    const payload = error.response?.data?.error

    // Status 0 means the request never reached anyone — DNS, radio, captive
    // portal. Any real status, even a 500, proves the server answered. A request
    // the app itself called off says nothing either way.
    if (!axios.isCancel(error)) connection.report(status !== 0)

    if (status === 401 && payload?.code === 'SESSION_REPLACED') {
      markSessionReplaced()
      clearLocalSession()
      await signOutClerk()
      window.dispatchEvent(new CustomEvent('quebol:unauthorized'))
      throw new ApiRequestError(
        payload.code,
        payload.message ?? 'This account is signed in on another device.',
        status,
        payload.details,
      )
    }

    const isAuthEndpoint =
      original?.url?.includes('/auth/refresh') || original?.url?.includes('/auth/login')
    const hadSession = Boolean(original?.headers?.get?.('Authorization'))
    if (
      status === 401 &&
      original &&
      !original._retry &&
      !isAuthEndpoint &&
      tokenStore.getRefresh()
    ) {
      original._retry = true
      refreshing = refreshing ?? refreshAccessToken()
      const newToken = await refreshing
      refreshing = null
      if (newToken) {
        original.headers.set('Authorization', `Bearer ${newToken}`)
        return api(original)
      }
    }

    // Out of session: drop every trace of it and send them to sign in. Guarded
    // on there having been a session at all — and on the error not coming from a
    // diner's X-Guest-Session check — so a guest 401 never bounces a staff user.
    const isGuestAuthError =
      payload?.code === 'SCAN_REQUIRED' || payload?.code === 'SESSION_INVALID'
    if (status === 401 && !isAuthEndpoint && !isGuestAuthError && hadSession) {
      if (isSupabaseEnabled) await signOut()
      await signOutClerk()
      clearLocalSession()
      window.dispatchEvent(new CustomEvent('quebol:unauthorized'))
    }

    // The venue's access window has run out. The dashboard mirrors this from the
    // venue payload, but a window can lapse with the tab already open — this is
    // what makes the screen catch up instead of erroring on every request.
    if (status === 403 && payload?.code === 'VENUE_ACCESS_EXPIRED') {
      window.dispatchEvent(new CustomEvent('quebol:venue-locked', { detail: payload.details }))
    }
    // A support session ends on the server's clock, or from another tab.
    if (status === 403 && payload?.code === 'SUPPORT_SESSION_REQUIRED') {
      window.dispatchEvent(new CustomEvent('quebol:support-ended'))
    }
    throw new ApiRequestError(
      payload?.code ?? 'NETWORK_ERROR',
      payload?.message ?? error.message ?? 'Something went wrong.',
      status,
      payload?.details,
    )
  },
)
