import { pushApi } from '@/lib/api/push'
import { canUseWebPush, iosNeedsHomeScreen } from '@/utils/pwa/platform'

/** The browser owns every step of signing up, and some never answer. */
const PROMPT_LIMIT_MS = 20_000
const STEP_LIMIT_MS = 10_000

/** `tabOnly`: allowed, but the browser refused alerts for when the tab is closed. */
export type PushResult = 'granted' | 'tabOnly' | 'denied' | 'install'

function within<T>(step: Promise<T>, limitMs: number): Promise<T> {
  let timer = 0
  const limit = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => reject(new Error('No answer from the browser')), limitMs)
  })
  return Promise.race([step, limit]).finally(() => window.clearTimeout(timer))
}

function urlBase64ToUint8Array(base64: string): Uint8Array {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4)
  const raw = atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'))
  const output = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i += 1) output[i] = raw.charCodeAt(i)
  return output
}

function toPayload(subscription: PushSubscription) {
  const json = subscription.toJSON()
  const keys = json.keys
  if (!json.endpoint || !keys?.p256dh || !keys.auth) {
    throw new Error('Incomplete push subscription')
  }
  return {
    endpoint: json.endpoint,
    keys: { p256dh: keys.p256dh, auth: keys.auth },
  }
}

export async function getPushRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (!('serviceWorker' in navigator)) return null
  return within(navigator.serviceWorker.ready, STEP_LIMIT_MS)
}

export async function currentPushPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (!canUseWebPush()) return 'unsupported'
  return Notification.permission
}

async function subscribeDevice(restaurantId: string) {
  const registration = await getPushRegistration()
  if (!registration) throw new Error('No service worker')
  const publicKey = await pushApi.vapidKey()
  const existing = await registration.pushManager.getSubscription()
  const subscription =
    existing ??
    (await within(
      registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey) as BufferSource,
      }),
      STEP_LIMIT_MS,
    ))
  await pushApi.subscribe(restaurantId, toPayload(subscription))
}

/** Always settles, so a button waiting on it can never spin for good. */
export async function enableKitchenPush(restaurantId: string): Promise<PushResult> {
  if (iosNeedsHomeScreen()) return 'install'
  if (!canUseWebPush()) return 'denied'
  await within(Notification.requestPermission(), PROMPT_LIMIT_MS).catch(() => undefined)
  if (Notification.permission !== 'granted') return 'denied'
  try {
    await subscribeDevice(restaurantId)
    return 'granted'
  } catch {
    return 'tabOnly'
  }
}

/** Allowing notifications is not enough. The device must also be signed up. */
export async function isKitchenPushOn(): Promise<boolean> {
  if (!canUseWebPush() || Notification.permission !== 'granted') return false
  const registration = await getPushRegistration()
  return Boolean(await registration?.pushManager.getSubscription())
}

export async function syncKitchenPush(restaurantId: string) {
  if (!canUseWebPush() || Notification.permission !== 'granted') return
  const registration = await getPushRegistration()
  const subscription = await registration?.pushManager.getSubscription()
  if (!subscription) return
  await pushApi.subscribe(restaurantId, toPayload(subscription))
}

export async function disableKitchenPush() {
  const registration = await getPushRegistration()
  const subscription = await registration?.pushManager.getSubscription()
  if (!subscription) return
  await pushApi.unsubscribe(subscription.endpoint)
  await subscription.unsubscribe()
}
