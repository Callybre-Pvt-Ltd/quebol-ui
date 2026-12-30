import { useEffect, useRef, useState } from 'react'
import { useWatch } from 'react-hook-form'

import { useSectionForm } from '@/hooks/settings/use-section-form/helper'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'
import type { Restaurant } from '@/types/restaurant'

interface LocationValues {
  isGeofenceEnabled: boolean
  latitude: string
  longitude: string
  geofenceRadiusMeters: number
}

export interface Place {
  display_name: string
  lat: string
  lon: string
}

export const RADII = [50, 100, 250, 500, 1000] as const

const text = (value: number | null) => (value === null ? '' : String(value))
const numberOrNull = (value: string) => (value.trim() === '' ? null : Number(value))

const read = (restaurant: Restaurant): LocationValues => ({
  isGeofenceEnabled: restaurant.isGeofenceEnabled,
  latitude: text(restaurant.latitude),
  longitude: text(restaurant.longitude),
  geofenceRadiusMeters: restaurant.geofenceRadiusMeters,
})

const toPatch = (values: LocationValues): Partial<Restaurant> => ({
  isGeofenceEnabled: values.isGeofenceEnabled,
  latitude: numberOrNull(values.latitude),
  longitude: numberOrNull(values.longitude),
  geofenceRadiusMeters: values.geofenceRadiusMeters,
})

function mapUrl(latitude: number, longitude: number): string {
  const box = [longitude - 0.006, latitude - 0.005, longitude + 0.006, latitude + 0.005].join(',')
  const query = new URLSearchParams({ bbox: box, layer: 'mapnik', marker: `${latitude},${longitude}` })
  return `https://www.openstreetmap.org/export/embed.html?${query}`
}

export function useLocationSection(props: SectionProps) {
  const section = useSectionForm(props, read, toPatch)
  const { form, t } = section
  const [search, setSearch] = useState('')
  const [places, setPlaces] = useState<Place[]>([])
  const [busy, setBusy] = useState<'search' | 'locate' | null>(null)
  const [note, setNote] = useState<{ tone: 'info' | 'success' | 'warning'; text: string } | null>(null)
  const abort = useRef<AbortController | null>(null)
  const [enabled, latitude, longitude, radius] = useWatch({
    control: form.control,
    name: ['isGeofenceEnabled', 'latitude', 'longitude', 'geofenceRadiusMeters'],
  })

  useEffect(() => () => abort.current?.abort(), [])

  const inRange = (value: string, limit: number) =>
    value.trim() !== '' && Number.isFinite(Number(value)) && Math.abs(Number(value)) <= limit
  const pinned = inRange(latitude, 90) && inRange(longitude, 180)

  const pin = (lat: number, lng: number, message: string) => {
    form.setValue('latitude', lat.toFixed(6), { shouldDirty: true, shouldValidate: true })
    form.setValue('longitude', lng.toFixed(6), { shouldDirty: true, shouldValidate: true })
    setNote({ tone: 'success', text: message })
  }

  return {
    ...section,
    enabled,
    radius,
    pinned,
    map: pinned ? mapUrl(Number(latitude), Number(longitude)) : null,
    setEnabled: (value: boolean) => form.setValue('isGeofenceEnabled', value, { shouldDirty: true }),
    radiusOptions: [...new Set([...RADII, radius])]
      .sort((a, b) => a - b)
      .map((value) => ({ value: String(value), label: t('location.metres', { count: value }) })),
    setRadius: (value: string) =>
      form.setValue('geofenceRadiusMeters', Number(value), { shouldDirty: true }),
    validCoordinate: (limit: number) => (value: string) =>
      (value.trim() === '' && !enabled) || inRange(value, limit) || t('location.coordinateInvalid'),
    search,
    setSearch,
    places,
    busy,
    note,
    find: async () => {
      const query = search.trim()
      if (!query) return
      abort.current?.abort()
      const controller = new AbortController()
      abort.current = controller
      setBusy('search')
      setNote(null)
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(query)}`,
          { headers: { 'Accept-Language': 'en' }, signal: controller.signal },
        )
        if (!response.ok) throw new Error(String(response.status))
        const found = (await response.json()) as Place[]
        setPlaces(found)
        if (found.length === 0) setNote({ tone: 'info', text: t('location.noResults') })
      } catch {
        if (controller.signal.aborted) return
        setPlaces([])
        setNote({ tone: 'warning', text: t('location.searchFailed') })
      }
      setBusy(null)
    },
    pick: (place: Place) => {
      pin(Number(place.lat), Number(place.lon), t('location.picked'))
      setPlaces([])
      setSearch('')
    },
    locate: () => {
      if (!navigator.geolocation) {
        setNote({ tone: 'warning', text: t('location.unsupported') })
        return
      }
      setBusy('locate')
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          setBusy(null)
          pin(coords.latitude, coords.longitude, t('location.located'))
        },
        () => {
          setBusy(null)
          setNote({ tone: 'warning', text: t('location.denied') })
        },
        { enableHighAccuracy: true, timeout: 10_000 },
      )
    },
  }
}
