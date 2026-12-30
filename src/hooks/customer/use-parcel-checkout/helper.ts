import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useCustomerContext } from '@/hooks/customer/context'
import { parcelApi } from '@/lib/api/parcel'
import { useCart } from '@/lib/cart/cart-context'
import { guestProfileStore } from '@/lib/customer/guest-profile-store'
import { queryKeys } from '@/lib/query/keys'
import type { ParcelDetails } from '@/types/order'

export const ASAP = 'asap'

export function useParcelCheckout() {
  const { t } = useTranslation('guest')
  const { restaurant, slug, isParcel } = useCustomerContext()
  const { orderItems } = useCart()
  const [saved] = useState(() => guestProfileStore.get(restaurant.id))
  const [name, setName] = useState(saved?.name ?? '')
  const [phone, setPhone] = useState(saved?.contactNumber ?? '')
  const [note, setNote] = useState('')
  const [choice, setChoice] = useState('')

  const options = useQuery({
    queryKey: queryKeys.pickupOptions(slug, JSON.stringify(orderItems)),
    queryFn: () => parcelApi.pickupOptions(slug, orderItems),
    enabled: isParcel && orderItems.length > 0,
    refetchInterval: 60_000,
  })
  const slots = (options.data?.slots ?? []).filter((slot) => !slot.full)
  const times = [
    ...(options.data?.asap ? [{ value: ASAP, label: t('parcel.asap') }] : []),
    ...slots.map((slot) => ({
      value: slot.at,
      label: slot.day === options.data?.today ? slot.time : `${slot.day}, ${slot.time}`,
    })),
  ]
  // A time that has since gone is never kept: the guest chooses again.
  const time = times.some((option) => option.value === choice)
    ? choice
    : options.data?.asap && !choice
      ? ASAP
      : ''
  const rules = restaurant.parcel
  const needsQuestions = Boolean(
    rules?.allowScheduled || rules?.requireName || rules?.requirePhone || rules?.requireNote,
  )
  const filled =
    (!rules?.requireName || name.trim() !== '') &&
    (!rules?.requirePhone || phone.replace(/\D/g, '').length >= 7) &&
    (!rules?.requireNote || note.trim() !== '')
  const details: ParcelDetails | null = isParcel
    ? {
        pickupAt: time && time !== ASAP ? time : null,
        customerName: name.trim() || null,
        customerPhone: phone.trim() || null,
        pickupNote: note.trim() || null,
      }
    : null

  return {
    rules,
    needsQuestions,
    name,
    setName,
    phone,
    setPhone,
    note,
    setNote,
    time,
    setTime: setChoice,
    times,
    loading: options.isLoading,
    failed: options.isError,
    noTimes: options.isSuccess && times.length === 0,
    prepMinutes: options.data?.prepMinutes ?? null,
    ready: !isParcel || (filled && (time !== '' || Boolean(rules?.allowAsap))),
    details,
    remember: () => guestProfileStore.set(restaurant.id, { name, contactNumber: phone || null }),
  }
}

export type ParcelCheckoutState = ReturnType<typeof useParcelCheckout>
