import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ReceiptText } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import type { ShellNavGroup, ShellNavItem } from '@/components/dashboard/app-shell/helper'
import type { PaletteSource } from '@/components/dashboard/command-palette/helper'
import { venueLocked } from '@/components/dashboard/no-access/helper'
import { VENUE_MOBILE_PRIORITY, VENUE_NAV, badgeText } from '@/constants/dashboard-nav'
import type { NavBadgeKey } from '@/constants/dashboard-nav'
import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import { useDocumentBrand } from '@/hooks/theme/use-document-brand/helper'
import { authApi } from '@/lib/api/auth'
import { ordersApi } from '@/lib/api/orders'
import { platformApi } from '@/lib/api/platform'
import { restaurantsApi } from '@/lib/api/restaurants'
import { useAuth } from '@/lib/auth/use-auth'
import { impersonationStore } from '@/lib/dashboard/impersonation-store'
import { restaurantStore } from '@/lib/dashboard/restaurant-store'
import { toast } from '@/lib/notify/toast'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { UserRole } from '@/types/auth'

/** setTimeout overflows past ~24.8 days; a window further out is re-armed on reload. */
const MAX_TIMER_MS = 2_147_000_000

export function useDashboardLayout() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { t } = useTranslation(['shell', 'common'])
  const { user } = useAuth()
  const { features } = usePlatformStatus()
  const impersonation = useSyncExternalStore(
    impersonationStore.subscribe,
    impersonationStore.getSnapshot,
    impersonationStore.getSnapshot,
  )
  const selectedId = useSyncExternalStore(
    restaurantStore.subscribe,
    restaurantStore.getSnapshot,
    restaurantStore.getSnapshot,
  )

  const ownQuery = useQuery({
    queryKey: queryKeys.restaurants,
    queryFn: () => restaurantsApi.list(),
  })

  const viewedQuery = useQuery({
    queryKey: queryKeys.restaurant(impersonation?.restaurantId ?? ''),
    queryFn: () => restaurantsApi.get(impersonation!.restaurantId),
    enabled: Boolean(impersonation?.restaurantId),
  })

  const restaurants = useMemo(() => ownQuery.data ?? [], [ownQuery.data])

  const restaurant = useMemo(() => {
    if (impersonation) return viewedQuery.data ?? null
    if (restaurants.length === 0) return null
    return restaurants.find((item) => item.id === selectedId) ?? restaurants[0]
  }, [impersonation, viewedQuery.data, restaurants, selectedId])

  const brand = useDocumentBrand(restaurant?.primaryColor)

  // The window can lapse while somebody is mid-shift with the tab open. The API
  // starts refusing, and this pulls the venue again so the screen catches up
  // instead of showing a dashboard whose every request now fails.
  // `clock` only exists to re-render: the lock is computed from the current
  // time, and a refetch that returns the same venue would not repaint on its own.
  const [, setClock] = useState(0)
  useEffect(() => {
    const onLocked = () => {
      setClock(Date.now())
      void queryClient.invalidateQueries({ queryKey: queryKeys.restaurants })
    }
    window.addEventListener('quebol:venue-locked', onLocked)
    return () => window.removeEventListener('quebol:venue-locked', onLocked)
  }, [queryClient])

  // Close the screen the moment the window ends, not on the next failed request.
  const accessEndsAt = restaurant?.accessExpiresAt ?? null
  useEffect(() => {
    if (!accessEndsAt) return
    const remaining = new Date(accessEndsAt).getTime() - Date.now()
    if (Number.isNaN(remaining) || remaining <= 0 || remaining > MAX_TIMER_MS) return
    const timer = window.setTimeout(() => setClock(Date.now()), remaining + 500)
    return () => window.clearTimeout(timer)
  }, [accessEndsAt])

  const locked = venueLocked(restaurant, user?.isSuperAdmin)

  const countsQuery = useQuery({
    queryKey: queryKeys.orderCounts(restaurant?.id ?? '', {}),
    queryFn: () => ordersApi.counts(restaurant!.id, {}),
    enabled: Boolean(restaurant?.id) && !locked,
    // Socket invalidation keeps this fresh; poll covers background / flaky sockets.
    refetchInterval: 60_000,
  })

  /** PENDING tickets — live via kitchen-alert socket invalidation + poll. */
  const pendingOrderCount = countsQuery.data?.new ?? 0

  /**
   * The role held at the venue on screen — not the one on the user row.
   *
   * Somebody who owns one cafe and cooks at another must see a cook's dashboard
   * while the second venue is selected. A super admin inside a support session
   * acts as an owner, for as long as the server honours that session.
   */
  const venueRole: UserRole | null = !restaurant
    ? null
    : (restaurant.viewerRole ?? (impersonation ? 'OWNER' : null))

  const canManageTeam = venueRole === 'OWNER' || venueRole === 'MANAGER'

  // Only owners and managers can read the staff list, so this never fires for a
  // cook — asking would just be a guaranteed 403 on every dashboard load.
  const staffQuery = useQuery({
    queryKey: queryKeys.staff(restaurant?.id ?? ''),
    queryFn: () => authApi.listStaff(restaurant?.id),
    enabled: canManageTeam && Boolean(restaurant?.id) && !locked,
    staleTime: freshFor.ownAction,
  })

  /** Teammates invited but never signed in — surfaced as a badge on Team. */
  const pendingInviteCount = (staffQuery.data ?? []).filter((member) => !member.hasJoined).length

  useEffect(() => {
    if (restaurant && !impersonation) restaurantStore.set(restaurant.id)
  }, [restaurant, impersonation])

  /**
   * Out of somebody else's venue and back to its page in the console.
   *
   * The console forgets the venue once it is on screen. Forgetting it here first
   * would send a super admin with no venue of their own to the console's front page.
   */
  const leaving = useRef(false)
  const leaveVenue = useCallback(() => {
    // Several requests can be refused at once. Only the first one has work to do.
    if (leaving.current) return
    leaving.current = true
    const venueId = impersonationStore.get()?.restaurantId
    void queryClient.invalidateQueries({ queryKey: queryKeys.supportSession })
    navigate(venueId ? `/dashboard/admin/venues/${venueId}` : '/dashboard/admin', {
      state: { leftSupport: true },
    })
    toast.info(t('support.ended'))
  }, [navigate, queryClient, t])

  const endSupport = useMutation({
    mutationFn: platformApi.endSupport,
    // Leaving always works. The session also ends by itself on the server.
    onSettled: leaveVenue,
  })
  const { mutate: endSupportNow, isPending: leavingSupport } = endSupport
  const exitImpersonation = useCallback(() => endSupportNow(), [endSupportNow])

  const [lookup, setLookup] = useState('')
  const orderLookup = useQuery({
    queryKey: queryKeys.orders(restaurant?.id ?? '', { search: lookup, pageSize: 6 }),
    queryFn: () => ordersApi.listForRestaurant(restaurant!.id, { search: lookup, pageSize: 6 }),
    enabled: Boolean(restaurant?.id) && !locked && lookup.length > 0,
    staleTime: freshFor.live,
  })

  const badgeFor = (key: NavBadgeKey | undefined) => {
    const count =
      key === 'pendingOrders' ? pendingOrderCount : key === 'pendingInvites' ? pendingInviteCount : 0
    if (!key || count === 0) return null
    return { text: badgeText(count), label: t(`badge.${key}`, { count }) }
  }

  // Nothing to open while the venue is locked out.
  const groups: ShellNavGroup[] =
    locked || !venueRole
      ? []
      : VENUE_NAV.map((section) => ({
          key: section.key,
          label: t(`group.${section.key}`),
          items: section.entries
            .filter((entry) => entry.roles.includes(venueRole))
            .filter((entry) => !entry.feature || features[entry.feature])
            .map((entry) => ({
              to: entry.to,
              label: t(`nav.${entry.key}`),
              icon: entry.icon,
              exact: entry.exact,
              badge: badgeFor(entry.badge),
            })),
        })).filter((group) => group.items.length > 0)

  const allItems = groups.flatMap((group) => group.items)
  const mobileItems = VENUE_MOBILE_PRIORITY.map((path) => allItems.find((item) => item.to === path))
    .filter((item): item is ShellNavItem => Boolean(item))
    .slice(0, 3)

  const palette: PaletteSource = {
    placeholder: t('searchVenue'),
    onSearch: setLookup,
    loading: orderLookup.isFetching,
    results: lookup
      ? (orderLookup.data?.items ?? []).map((order) => ({
          id: `order:${order.id}`,
          label: t('orderResult', { number: order.orderNumber }),
          hint: [
            order.tableNumber ? `${t('common:labels.table')} ${order.tableNumber}` : null,
            t(`common:status.${order.status}`),
          ]
            .filter(Boolean)
            .join(' · '),
          icon: ReceiptText,
          run: () => navigate(`/dashboard?order=${order.id}`),
        }))
      : [],
  }

  const listLoading = ownQuery.isLoading && !ownQuery.data
  const viewLoading = Boolean(impersonation) && viewedQuery.isLoading && !viewedQuery.data

  // The server ended or never had this session, so stop drawing somebody else's venue.
  useEffect(() => {
    const onEnded = () => {
      if (impersonationStore.get()) leaveVenue()
    }
    window.addEventListener('quebol:support-ended', onEnded)
    return () => window.removeEventListener('quebol:support-ended', onEnded)
  }, [leaveVenue])

  return {
    user,
    restaurant,
    brand,
    impersonation,
    venueLoading: listLoading || viewLoading,
    venueError: impersonation ? viewedQuery.isError : ownQuery.isError,
    refetch: impersonation ? viewedQuery.refetch : ownQuery.refetch,
    exitImpersonation,
    leavingSupport,
    venueOptions:
      restaurant && !restaurants.some((venue) => venue.id === restaurant.id)
        ? [restaurant, ...restaurants]
        : restaurants,
    venueRole,
    locked,
    groups,
    mobileItems,
    palette,
    // Straight to the console when there is no venue to show a super admin.
    sendToPlatform: Boolean(
      user?.isSuperAdmin && !impersonation && !listLoading && !ownQuery.isError && !restaurant,
    ),
    switchVenue: (restaurantId: string) => {
      if (!restaurantId) return
      impersonationStore.clear()
      restaurantStore.set(restaurantId)
    },
  }
}
