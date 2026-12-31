import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { fromDayValue, toDayValue } from '@/components/global/date-field/helper'
import { offersApi } from '@/lib/api/offers'
import { toast } from '@/lib/notify/toast'
import type { Offer, OfferKind } from '@/types/offer'
import { errorMessage } from '@/utils/error-message'
import {
  countsItems,
  EMPTY_OFFER,
  offerSentence,
  offerToForm,
  offerToPayload,
  validateOffer,
  valueKindOf,
} from '@/utils/offers/offer-form'
import type { OfferForm } from '@/utils/offers/offer-form'

export interface OfferEditorProps {
  /** Null while adding. */
  offer: Offer | null
  restaurantId: string
  currency: string
  onSaved: (offer: Offer) => void
  onClose: () => void
}

export function useOfferEditor({
  offer,
  restaurantId,
  currency,
  onSaved,
  onClose,
}: OfferEditorProps) {
  const { t } = useTranslation('menuManager')
  const [baseline] = useState(() => (offer ? offerToForm(offer) : EMPTY_OFFER))
  const [form, setForm] = useState<OfferForm>(baseline)
  const [showErrors, setShowErrors] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const errors = validateOffer(form)
  const dirty = JSON.stringify(form) !== JSON.stringify(baseline)

  const save = useMutation({
    mutationFn: () =>
      offer
        ? offersApi.update(restaurantId, offer.id, offerToPayload(form))
        : offersApi.create(restaurantId, offerToPayload(form)),
    onSuccess: (saved) => {
      toast.success(t('offer.saved', { name: saved.title }))
      onSaved(saved)
      onClose()
    },
  })

  const set = <K extends keyof OfferForm>(key: K, value: OfferForm[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

  return {
    form,
    set,
    setKind: (kind: OfferKind) =>
      setForm((current) => ({
        ...current,
        kind,
        // One plate cannot be "buy one, get one".
        minItemCount:
          kind === 'BOGO' && Number(current.minItemCount) < 2 ? '2' : current.minItemCount,
      })),
    dirty,
    busy: save.isPending,
    saveError: save.error ? errorMessage(save.error, t('saveFailed')) : '',
    errorFor: (key: keyof OfferForm) =>
      showErrors && errors[key] ? t(`error.${errors[key]}`) : undefined,
    byItems: countsItems(form.kind),
    byPercent: valueKindOf(form) === 'PERCENT',
    sentence: offerSentence(t, form, currency),
    starts: toDayValue(form.startsAt),
    ends: toDayValue(form.endsAt),
    setStarts: (value: Parameters<typeof fromDayValue>[0]) =>
      set('startsAt', fromDayValue(value, 'start')),
    setEnds: (value: Parameters<typeof fromDayValue>[0]) =>
      set('endsAt', fromDayValue(value, 'end')),
    leaving,
    stay: () => setLeaving(false),
    requestClose: () => (dirty ? setLeaving(true) : onClose()),
    submit: (event: FormEvent) => {
      event.preventDefault()
      if (Object.keys(errors).length > 0) setShowErrors(true)
      else save.mutate()
    },
  }
}
