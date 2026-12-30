import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { ApiRequestError } from '@/lib/api/client'

import { guestProfileStore } from '@/lib/customer/guest-profile-store'
import { guestTokenStore } from '@/lib/customer/guest-token'
import { sessionStore } from '@/lib/customer/session-store'
import { createNamedTableSession, createParcelSession } from '@/lib/customer/table-session'
import type { OrderType } from '@/types/order'
import type { PublicRestaurant } from '@/types/restaurant'
import type { OrderingBlock } from '@/utils/customer/ordering-block'
import { errorMessage } from '@/utils/error-message'

export interface GuestWelcomeProps {
  restaurant: PublicRestaurant
  block: OrderingBlock | null
  tableNumber: string | null
  roomNumber: string | null
  locationLabel: string
  modes: OrderType[]
  onReady: () => void
  onParcel: () => void
}

export function useGuestWelcome({
  restaurant,
  tableNumber,
  roomNumber,
  modes,
  onReady,
  onParcel,
}: GuestWelcomeProps) {
  const { t } = useTranslation('guest')
  const { id: restaurantId, slug } = restaurant
  const saved = guestProfileStore.get(restaurantId)
  const [name, setName] = useState(saved?.name ?? '')
  const [contactNumber, setContactNumber] = useState(saved?.contactNumber ?? '')
  const [nameError, setNameError] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [failed, setFailed] = useState('')
  const [occupied, setOccupied] = useState(false)

  const [mode, setMode] = useState<OrderType>(modes[0] ?? 'DINE_IN')

  const startParcel = async () => {
    setFailed('')
    setSubmitting(true)
    try {
      await createParcelSession(restaurantId, slug)
      onParcel()
    } catch (err: unknown) {
      setFailed(errorMessage(err, t('welcome.failed')))
    } finally {
      setSubmitting(false)
    }
  }

  const submit = async () => {
    if (mode === 'PARCEL') return startParcel()
    const trimmedName = name.trim()
    if (!trimmedName) {
      setNameError(true)
      return
    }
    setNameError(false)
    setFailed('')
    setOccupied(false)
    setSubmitting(true)
    try {
      await createNamedTableSession(
        restaurantId,
        slug,
        tableNumber,
        {
          name: trimmedName,
          contactNumber: contactNumber.trim() || undefined,
        },
        roomNumber,
      )
      onReady()
    } catch (err: unknown) {
      sessionStore.clear(restaurantId)
      guestTokenStore.clear(restaurantId)
      // Read the code off the error the API client actually throws. This used to
      // dig for `err.response.data.detail.code`, a shape nothing in the app
      // produces, so an occupied table always fell through to the generic
      // "could not start this table" — the one message that tells a guest
      // nothing and suggests retrying something that will fail again.
      const code = err instanceof ApiRequestError ? err.code : ''
      setOccupied(code === 'TABLE_OCCUPIED')
      setFailed(errorMessage(err, t('welcome.failed')))
    } finally {
      setSubmitting(false)
    }
  }

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    void submit()
  }

  return {
    mode,
    setMode: (value: OrderType) => {
      setMode(value)
      setFailed('')
      setOccupied(false)
    },
    modeOptions: modes.map((value) => ({ value, label: t(`mode.${value}`) })),
    name,
    contactNumber,
    nameError,
    submitting,
    failed,
    occupied,
    setName: (value: string) => {
      setName(value)
      if (value.trim()) setNameError(false)
    },
    setContactNumber,
    onSubmit,
  }
}
