import { publicApi } from '@/lib/api/public'
import { guestProfileStore } from '@/lib/customer/guest-profile-store'
import { guestTokenStore, setActiveGuestVenue } from '@/lib/customer/guest-token'
import { scanTokenStore } from '@/lib/customer/scan-token'
import { sessionStore, type StoredCustomerSession } from '@/lib/customer/session-store'
import type { CustomerSession } from '@/types/customer'

/** Thrown when there is no scanned code to check in with. */
export const SCAN_REQUIRED = 'SCAN_REQUIRED'

const inflight = new Map<string, Promise<StoredCustomerSession>>()

function toStored(session: CustomerSession, named: boolean): StoredCustomerSession {
  return {
    id: session.id,
    name: session.name,
    orderType: session.orderType,
    contactNumber: session.contactNumber,
    tableNumber: session.tableNumber,
    roomNumber: session.roomNumber,
    expiresAt: session.expiresAt,
    named,
  }
}

export function hasNamedTableSession(
  restaurantId: string,
  table: string | null,
  room?: string | null,
): boolean {
  if (!table && !room) return false
  const stored = sessionStore.get(restaurantId)
  if (!stored?.named || !guestTokenStore.get(restaurantId)) return false
  if (room && stored.roomNumber === room.trim()) {
    setActiveGuestVenue(restaurantId)
    return true
  }
  if (table && stored.tableNumber === table.trim()) {
    setActiveGuestVenue(restaurantId)
    return true
  }
  return false
}

/**
 * The stored check-in, or nothing.
 *
 * This used to quietly rebuild an expired session from the remembered guest
 * profile, which meant the four-hour limit could never actually end a visit —
 * every reopen of the link minted a fresh one. A session now only ever comes
 * from a scan.
 */
export async function ensureTableSession(
  restaurantId: string,
  slug: string,
  table: string | null,
  room?: string | null,
): Promise<StoredCustomerSession> {
  const tableNumber = table?.trim() || null
  const roomNumber = room?.trim() || null
  const stored = sessionStore.get(restaurantId)
  // A remembered session is only usable while this device still holds the token
  // that proves it. Without one there is nothing to speak with, so the guest is
  // sent back to the sticker rather than left with a session the server will
  // refuse on the next call.
  if (
    stored &&
    guestTokenStore.get(restaurantId) &&
    ((roomNumber && stored.roomNumber === roomNumber) ||
      (tableNumber && stored.tableNumber === tableNumber))
  ) {
    setActiveGuestVenue(restaurantId)
    return stored
  }

  const token = scanTokenStore.get(slug)
  const profile = guestProfileStore.get(restaurantId)
  if (!token || !profile) throw new Error(SCAN_REQUIRED)

  return createNamedTableSession(
    restaurantId,
    slug,
    tableNumber,
    {
      name: profile.name,
      contactNumber: profile.contactNumber ?? undefined,
    },
    roomNumber,
  )
}

/** This phone is on a parcel visit it can still speak for. */
export function hasParcelSession(restaurantId: string): boolean {
  return (
    sessionStore.get(restaurantId)?.orderType === 'PARCEL' &&
    Boolean(guestTokenStore.get(restaurantId))
  )
}

export async function createParcelSession(restaurantId: string, slug: string): Promise<void> {
  const scanToken = scanTokenStore.get(slug)
  if (!scanToken) throw new Error(SCAN_REQUIRED)
  const session = await publicApi.createSession({
    scanToken,
    slug,
    restaurantId,
    orderType: 'PARCEL',
  })
  guestTokenStore.set(restaurantId, session.token, true)
  setActiveGuestVenue(restaurantId)
  sessionStore.set(restaurantId, toStored(session, false))
  scanTokenStore.consume(slug)
}

export async function createNamedTableSession(
  restaurantId: string,
  slug: string,
  table: string | null,
  profile: { name: string; contactNumber?: string },
  room?: string | null,
): Promise<StoredCustomerSession> {
  const tableNumber = table?.trim() || null
  const roomNumber = room?.trim() || null
  const name = profile.name.trim()
  const contactNumber = profile.contactNumber?.trim() || null
  const stored = sessionStore.get(restaurantId)
  if (
    stored?.named &&
    guestTokenStore.get(restaurantId) &&
    ((roomNumber && stored.roomNumber === roomNumber) ||
      (tableNumber && stored.tableNumber === tableNumber))
  ) {
    setActiveGuestVenue(restaurantId)
    guestProfileStore.set(restaurantId, {
      name: stored.name,
      contactNumber: stored.contactNumber ?? null,
    })
    return stored
  }

  const scanToken = scanTokenStore.get(slug)
  if (!scanToken) throw new Error(SCAN_REQUIRED)

  const key = `${restaurantId}:${roomNumber ? `r-${roomNumber}` : `t-${tableNumber}`}`
  const pending = inflight.get(key)
  if (pending) return pending

  const request = publicApi
    .createSession({
      scanToken,
      slug,
      restaurantId,
      name,
      contactNumber,
      guestCount: 1,
      roomNumber,
    })
    .then((session) => {
      const next = toStored(session, true)
      // Store the token before anything can make a request with it.
      guestTokenStore.set(restaurantId, session.token)
      setActiveGuestVenue(restaurantId)
      sessionStore.set(restaurantId, next)
      guestProfileStore.set(restaurantId, {
        name: next.name,
        contactNumber: next.contactNumber ?? contactNumber,
      })
      // One scan, one check-in. Holding on to it would let a tab that stayed
      // open all week keep renewing itself.
      scanTokenStore.consume(slug)
      return next
    })
    .finally(() => {
      inflight.delete(key)
    })

  inflight.set(key, request)
  return request
}
