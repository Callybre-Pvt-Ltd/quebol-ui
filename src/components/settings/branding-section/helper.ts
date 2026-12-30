import { useWatch } from 'react-hook-form'

import { applyBrandToDocument } from '@/hooks/theme/use-document-brand/helper'
import { textOrNull, useSectionForm } from '@/hooks/settings/use-section-form/helper'
import type { SectionProps } from '@/hooks/settings/use-section-form/helper'
import type { Restaurant } from '@/types/restaurant'
import { PLATFORM_PRIMARY, buildBrandPalette, normalizeHex } from '@/utils/theme/brand-palette'

interface BrandingValues {
  primaryColor: string
  mapsUrl: string
  instagramUrl: string
  googleReviewUrl: string
}

const read = (restaurant: Restaurant): BrandingValues => ({
  primaryColor: normalizeHex(restaurant.primaryColor) ?? PLATFORM_PRIMARY,
  mapsUrl: restaurant.mapsUrl ?? '',
  instagramUrl: restaurant.instagramUrl ?? '',
  googleReviewUrl: restaurant.googleReviewUrl ?? '',
})

const toPatch = (values: BrandingValues): Partial<Restaurant> => {
  const primaryColor = normalizeHex(values.primaryColor) ?? PLATFORM_PRIMARY
  applyBrandToDocument(primaryColor)
  return {
    primaryColor,
    mapsUrl: textOrNull(values.mapsUrl),
    instagramUrl: textOrNull(values.instagramUrl),
    googleReviewUrl: textOrNull(values.googleReviewUrl),
  }
}

export function useBrandingSection(props: SectionProps) {
  const section = useSectionForm(props, read, toPatch)
  const { form, t } = section
  const typed = useWatch({ control: form.control, name: 'primaryColor' })
  const colour = normalizeHex(typed)
  const setColour = (value: string) =>
    form.setValue('primaryColor', value.toUpperCase(), { shouldDirty: true, shouldValidate: true })

  return {
    ...section,
    colour: colour ?? PLATFORM_PRIMARY,
    brand: buildBrandPalette(colour ?? PLATFORM_PRIMARY),
    isDefault: colour === PLATFORM_PRIMARY,
    setColour,
    reset: () => setColour(PLATFORM_PRIMARY),
    validHex: (value: string) => normalizeHex(value) !== null || t('branding.invalid'),
    validLink: (value: string) =>
      value.trim() === '' || /^https?:\/\/\S+$/i.test(value.trim()) || t('branding.linkInvalid'),
  }
}
