import { useCallback, useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'

import { useNow } from '@/hooks/global/use-now/helper'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { useDocumentBrand } from '@/hooks/theme/use-document-brand/helper'
import { useGuestSurface } from '@/hooks/theme/use-guest-surface/helper'
import { ApiRequestError } from '@/lib/api/client'
import { publicApi } from '@/lib/api/public'
import { guestProfileStore } from '@/lib/customer/guest-profile-store'
import { setActiveGuestVenue } from '@/lib/customer/guest-token'
import { scanTokenStore } from '@/lib/customer/scan-token'
import { sessionStore } from '@/lib/customer/session-store'
import {
  createNamedTableSession,
  hasNamedTableSession,
  hasParcelSession,
} from '@/lib/customer/table-session'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { OrderType } from '@/types/order'
import type { UnavailableReason } from '@/types/restaurant'
import { orderingBlock } from '@/utils/customer/ordering-block'
import { guestPrimary } from '@/utils/theme/brand-palette'

const UNAVAILABLE_HINT_KEYS = {
  NOT_PUBLISHED: 'unavailable.notPublished',
  SUSPENDED: 'unavailable.suspended',
} as const satisfies Record<UnavailableReason, string>

const PROFILE_RETRIES = 4

function isNotFound(error: unknown): boolean {
  return error instanceof ApiRequestError && error.status === 404
}

function unavailableHintKey(reason: UnavailableReason | null | undefined) {
  return reason ? (UNAVAILABLE_HINT_KEYS[reason] ?? 'unavailable.generic') : 'unavailable.generic'
}

function calculateDistanceInMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371e3
  const phi1 = (lat1 * Math.PI) / 180
  const phi2 = (lat2 * Math.PI) / 180
  const deltaPhi = ((lat2 - lat1) * Math.PI) / 180
  const deltaLambda = ((lon2 - lon1) * Math.PI) / 180

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return Math.round(R * c)
}

export function useCustomerLayout() {
  const { t } = useTranslation('guest')
  const { status: platform } = usePlatformStatus()
  const now = useNow()
  const { slug = '' } = useParams<{ slug: string }>()
  const [params] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [identityNonce, setIdentityNonce] = useState(0)
  const [restoreFailed, setRestoreFailed] = useState(false)
  const [tableOccupied, setTableOccupied] = useState(false)
  const [geoState, setGeoState] = useState<
    'idle' | 'checking' | 'granted' | 'denied' | 'out_of_bounds'
  >('idle')
  const [userDistance, setUserDistance] = useState<number | null>(null)

  const query = useQuery({
    queryKey: queryKeys.publicRestaurant(slug),
    queryFn: () => publicApi.getRestaurant(slug),
    enabled: Boolean(slug),
    // A venue that was unpublished a minute ago may be live now: only a serving
    // answer is worth trusting for long.
    staleTime: (q) => (q.state.data?.isServing === false ? 0 : freshFor.guest),
    refetchInterval: freshFor.guest,
    // The first scan after a quiet spell can land on an API that is still waking
    // up. Keep trying for a while instead of telling a seated guest the menu
    // does not exist; a real 404 stops at once.
    retry: (failures, error) => !isNotFound(error) && failures < PROFILE_RETRIES,
    retryDelay: (attempt) => Math.min(1500 * 2 ** attempt, 8000),
  })
  const notFound = isNotFound(query.error)

  useEffect(() => {
    if (!slug || !query.data?.isServing) return
    void queryClient.prefetchQuery({
      queryKey: queryKeys.publicMenu(slug),
      queryFn: () => publicApi.getMenu(slug),
      staleTime: freshFor.guest,
    })
  }, [slug, query.data?.isServing, queryClient])

  useEffect(() => {
    if (query.data?.id) {
      setActiveGuestVenue(query.data.id)
    }
  }, [query.data?.id])

  // The scan token rides in on `k`, is put away out of the URL's reach, and is
  // then wiped from the address bar with a replacing navigation
  const scanFromUrl = (params.get('k') ?? '').trim()
  useEffect(() => {
    if (!slug || !scanFromUrl) return
    scanTokenStore.set(slug, scanFromUrl)
    const next = new URLSearchParams(params)
    next.delete('k')
    next.delete('tid')
    const search = next.toString()
    navigate(
      { pathname: location.pathname, search: search ? `?${search}` : '' },
      { replace: true },
    )
  }, [slug, scanFromUrl, params, navigate, location.pathname])

  const storedSession = query.data ? sessionStore.get(query.data.id) : null
  const tableFromUrl = (params.get('table') ?? '').trim() || null
  const roomFromUrl = (params.get('room') ?? '').trim() || null
  const parcelFromUrl = params.get('type') === 'parcel'
  const onTrack = location.pathname.includes('/track/')
  const onReview = location.pathname.endsWith('/review')
  const onIndex = location.pathname.replace(/\/$/, '') === `/r/${slug}`

  const parcelSession = Boolean(
    query.data && !tableFromUrl && !roomFromUrl && hasParcelSession(query.data.id),
  )
  const roomNumber = parcelFromUrl ? null : roomFromUrl || storedSession?.roomNumber || null
  const tableNumber = parcelFromUrl
    ? null
    : tableFromUrl || (roomNumber ? null : storedSession?.tableNumber) || null
  const isRoom = Boolean(roomNumber)
  const locationLabel = isRoom
    ? t('place.room', { number: roomNumber })
    : tableNumber
      ? t('place.table', { number: tableNumber })
      : parcelSession
        ? t('place.parcel')
        : ''

  const scanToken = slug ? scanTokenStore.get(slug) : null
  const hasSession = parcelSession || Boolean(
    query.data && hasNamedTableSession(query.data.id, tableNumber, roomNumber),
  )

  const canOrder = hasSession
  const hasLocation = Boolean(tableNumber || roomNumber)
  const modes: OrderType[] = []
  if (hasLocation && query.data?.dineInEnabled !== false) modes.push('DINE_IN')
  if (query.data?.parcel?.enabled) modes.push('PARCEL')
  const canTakeParcel = modes.includes('PARCEL')
  const needsLocationInUrl = Boolean(
    hasLocation && !tableFromUrl && !roomFromUrl && !onTrack && !onReview,
  )
  const savedProfile = query.data ? guestProfileStore.get(query.data.id) : null

  // Geofencing verification
  const checkGeofence = useCallback(() => {
    if (
      !query.data?.isGeofenceEnabled ||
      query.data.latitude == null ||
      query.data.longitude == null
    ) {
      return
    }

    if (sessionStorage.getItem(`quebol_geo_${query.data.id}`) === 'ok') {
      return
    }

    if (!('geolocation' in navigator)) {
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const dist = calculateDistanceInMeters(
          query.data!.latitude!,
          query.data!.longitude!,
          pos.coords.latitude,
          pos.coords.longitude,
        )
        const radius = query.data!.geofenceRadiusMeters || 100
        setUserDistance(dist)
        // Indoors a phone's fix is often off by more than the whole radius.
        // Give the guest the benefit of the reported accuracy rather than
        // locking someone sitting at the table out of the menu.
        if (dist - (pos.coords.accuracy || 0) <= radius) {
          sessionStorage.setItem(`quebol_geo_${query.data!.id}`, 'ok')
          setGeoState('granted')
        } else {
          setGeoState('out_of_bounds')
        }
      },
      (error) => {
        // Only an explicit "no" blocks. A timeout or a missing fix is the
        // phone failing, not the guest refusing — let them in.
        setGeoState(error.code === error.PERMISSION_DENIED ? 'denied' : 'granted')
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    )
  }, [query.data])

  useEffect(() => {
    if (query.data && !onTrack && !onReview) {
      checkGeofence()
    }
  }, [query.data, checkGeofence, onTrack, onReview])

  const restoringIdentity = Boolean(
    scanToken &&
      hasLocation &&
      !canTakeParcel &&
      query.data &&
      !hasSession &&
      savedProfile &&
      !restoreFailed &&
      !tableOccupied &&
      !onTrack &&
      !onReview,
  )
  const needsIdentity = Boolean(
    scanToken &&
      modes.length > 0 &&
      query.data &&
      !hasSession &&
      (canTakeParcel || !savedProfile || restoreFailed) &&
      !tableOccupied &&
      !onTrack &&
      !onReview,
  )
  const needsScan = Boolean(
    !scanToken && !hasSession && hasLocation && query.data && !onTrack && !onReview,
  )

  useEffect(() => {
    if (!restoringIdentity || !query.data || !hasLocation || !savedProfile) return

    let cancelled = false
    void createNamedTableSession(
      query.data.id,
      slug,
      tableNumber,
      {
        name: savedProfile.name,
        contactNumber: savedProfile.contactNumber ?? undefined,
      },
      roomNumber,
    )
      .then(() => {
        if (!cancelled) setIdentityNonce((value) => value + 1)
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const isOcc =
            (err instanceof ApiRequestError && err.code === 'TABLE_OCCUPIED') ||
            (err as { response?: { data?: { detail?: { code?: string } } } })?.response
              ?.data?.detail?.code === 'TABLE_OCCUPIED' ||
            String(err).includes('TABLE_OCCUPIED') ||
            String(err).includes('occupied')
          if (isOcc) {
            setTableOccupied(true)
          } else {
            setRestoreFailed(true)
          }
        }
      })

    return () => {
      cancelled = true
    }
  }, [
    restoringIdentity,
    query.data,
    tableNumber,
    roomNumber,
    savedProfile,
    slug,
    identityNonce,
    hasLocation,
  ])

  const restPath = location.pathname.replace(new RegExp(`^/r/${slug}`), '') || '/menu'
  useGuestSurface()
  const brand = useDocumentBrand(guestPrimary(query.data?.primaryColor))

  return {
    slug,
    query,
    notFound,
    retryProfile: () => void query.refetch(),
    tableNumber,
    roomNumber,
    isRoom,
    locationLabel,
    canOrder,
    isParcel: parcelSession,
    modes,
    onTrack,
    onIndex,
    block: query.data ? orderingBlock(query.data, platform, now) : null,
    needsLocationInUrl,
    needsIdentity,
    needsScan,
    restoringIdentity,
    tableOccupied,
    geoState,
    userDistance,
    retryGeofence: checkGeofence,
    brand,
    unavailableHint: unavailableHintKey(query.data?.unavailableReason),
    browseMenu: () => {
      navigate(`/r/${slug}/menu`, { replace: true })
    },
    retryOccupied: () => setTableOccupied(false),
    startedParcel: () => {
      setIdentityNonce((value) => value + 1)
      navigate(`/r/${slug}/menu`, { replace: true })
    },
    markIdentified: () => {
      setRestoreFailed(false)
      setIdentityNonce((value) => value + 1)
    },
    restPath: restPath === '/' ? '/menu' : restPath,
  }
}
