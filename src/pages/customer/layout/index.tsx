import { Clock, Lock, MapPin, MapPinOff, QrCode, SearchX } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Navigate, Outlet } from 'react-router-dom'

import { GuestOrderWatch } from '@/components/customer/guest-order-watch'
import { GuestWelcome } from '@/components/customer/guest-welcome'
import { Button } from '@/components/global/button'
import { EmptyState } from '@/components/global/empty-state'
import { ErrorBoundary } from '@/components/global/error-boundary'
import { LoadError } from '@/components/global/load-error'
import { Skeleton } from '@/components/global/skeleton'
import type { CustomerOutlet } from '@/hooks/customer/context'
import { CartProvider } from '@/lib/cart/cart-context'
import { customerPath } from '@/lib/customer/paths'

import { useCustomerLayout } from './helper'
import { Centered, LoadingGrid, LoadingRows, Shell } from './styled'

export function CustomerLayout() {
  const { t } = useTranslation('guest')
  const page = useCustomerLayout()
  const { query, slug, brand, tableNumber, roomNumber, isRoom, canOrder, restPath } = page
  const hasPlace = Boolean(tableNumber || roomNumber)

  if (query.isLoading || (page.restoringIdentity && hasPlace)) {
    return (
      <Shell $brand={brand}>
        <LoadingGrid aria-busy>
          <Skeleton height="180px" />
          <Skeleton height="28px" width="60%" />
          <Skeleton height="16px" width="85%" />
          <LoadingRows>
            <Skeleton height="136px" />
            <Skeleton height="136px" />
            <Skeleton height="136px" />
          </LoadingRows>
        </LoadingGrid>
      </Shell>
    )
  }

  if (!query.data) {
    return (
      <Shell $brand={brand}>
        <Centered>
          {page.notFound ? (
            <EmptyState
              icon={SearchX}
              title={t('unavailable.notFound')}
              hint={t('unavailable.notFoundHint')}
            />
          ) : (
            <LoadError onRetry={page.retryProfile} />
          )}
        </Centered>
      </Shell>
    )
  }

  const restaurant = query.data

  // An order that is already placed can still be followed after the menu closes.
  if (!restaurant.isServing && !page.onTrack) {
    return (
      <Shell $brand={brand}>
        <Centered>
          <EmptyState
            icon={Clock}
            title={t('unavailable.title')}
            hint={t(page.unavailableHint)}
          />
        </Centered>
      </Shell>
    )
  }

  if (page.geoState === 'denied') {
    return (
      <Shell $brand={brand}>
        <Centered>
          <EmptyState
            icon={MapPinOff}
            title={t('welcome.geoDeniedTitle')}
            hint={t('welcome.geoDeniedHint', { venue: restaurant.name })}
            action={<Button onClick={page.retryGeofence}>{t('welcome.geoDeniedRetry')}</Button>}
          />
        </Centered>
      </Shell>
    )
  }

  if (page.geoState === 'out_of_bounds') {
    return (
      <Shell $brand={brand}>
        <Centered>
          <EmptyState
            icon={MapPin}
            title={t('welcome.geoFarTitle')}
            hint={t('welcome.geoFarHint', {
              distance: page.userDistance,
              venue: restaurant.name,
              max: restaurant.geofenceRadiusMeters || 100,
            })}
            action={<Button onClick={page.retryGeofence}>{t('welcome.geoFarRetry')}</Button>}
          />
        </Centered>
      </Shell>
    )
  }

  if (page.tableOccupied) {
    return (
      <Shell $brand={brand}>
        <Centered>
          <EmptyState
            icon={Lock}
            title={t(isRoom ? 'welcome.roomOccupiedTitle' : 'welcome.tableOccupiedTitle')}
            hint={t(isRoom ? 'welcome.roomOccupiedHint' : 'welcome.tableOccupiedHint')}
            action={
              <>
                <Button onClick={page.retryOccupied}>{t('welcome.tryAgain')}</Button>
                <Button variant="outline" onClick={page.browseMenu}>
                  {t('welcome.browse')}
                </Button>
              </>
            }
          />
        </Centered>
      </Shell>
    )
  }

  if (page.needsLocationInUrl && hasPlace) {
    return <Navigate to={customerPath(slug, restPath, tableNumber, roomNumber)} replace />
  }

  if (page.needsIdentity) {
    return (
      <Shell $brand={brand}>
        <GuestWelcome
          restaurant={restaurant}
          block={page.block}
          tableNumber={tableNumber}
          roomNumber={roomNumber}
          locationLabel={page.locationLabel}
          modes={page.modes}
          onReady={page.markIdentified}
          onParcel={page.startedParcel}
        />
      </Shell>
    )
  }

  if (page.needsScan) {
    return (
      <Shell $brand={brand}>
        <Centered>
          <EmptyState
            icon={QrCode}
            title={t('welcome.expiredTitle')}
            hint={t('welcome.expiredHint')}
            action={
              <Button variant="outline" onClick={page.browseMenu}>
                {t('welcome.browse')}
              </Button>
            }
          />
        </Centered>
      </Shell>
    )
  }

  if (page.onIndex) {
    return (
      <Navigate
        to={customerPath(slug, '/menu', canOrder ? tableNumber : null, canOrder ? roomNumber : null)}
        replace
      />
    )
  }

  if (!canOrder && restPath.startsWith('/cart')) {
    return <Navigate to={customerPath(slug, '/menu', null, null)} replace />
  }

  const context: CustomerOutlet = {
    restaurant,
    slug,
    tableNumber,
    roomNumber,
    isRoom,
    isParcel: page.isParcel,
    locationLabel: page.locationLabel,
    canOrder,
    block: page.block,
  }

  return (
    <Shell $brand={brand}>
      <CartProvider
        key={`${restaurant.id}:${page.isParcel ? 'parcel' : (roomNumber ?? tableNumber ?? 'none')}`}
        // Each kind of order keeps its own cart, so one is never turned into the other.
        restaurantId={page.isParcel ? `parcel.${restaurant.id}` : restaurant.id}
      >
        {canOrder && <GuestOrderWatch context={context} />}
        <ErrorBoundary area="customer.page">
          <Outlet context={context} />
        </ErrorBoundary>
      </CartProvider>
    </Shell>
  )
}
