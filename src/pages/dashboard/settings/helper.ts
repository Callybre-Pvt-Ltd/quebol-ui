import { useCallback, useEffect, useState } from 'react'
import {
  BellRing,
  Building2,
  Clock,
  MapPin,
  Package,
  Palette,
  Percent,
  ShoppingBag,
  Store,
  type LucideIcon,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'

const SECTIONS = [
  { key: 'profile', icon: Store },
  { key: 'hours', icon: Clock },
  { key: 'ordering', icon: ShoppingBag },
  { key: 'parcel', icon: Package },
  { key: 'charges', icon: Percent },
  { key: 'location', icon: MapPin },
  { key: 'branding', icon: Palette },
  { key: 'alerts', icon: BellRing },
  { key: 'account', icon: Building2 },
] as const satisfies ReadonlyArray<{ key: string; icon: LucideIcon }>
export type SettingsSection = (typeof SECTIONS)[number]['key']

export function useSettingsPage() {
  const { t } = useTranslation('settings')
  const [params, setParams] = useSearchParams()
  const [dirty, setDirty] = useState(false)
  const [wanted, setWanted] = useState<SettingsSection | null>(null)
  const section = SECTIONS.find((entry) => entry.key === params.get('section'))?.key ?? 'profile'

  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const go = useCallback(
    (next: SettingsSection) => {
      setWanted(null)
      setParams({ section: next }, { replace: true })
    },
    [setParams],
  )

  return {
    t,
    section,
    sections: SECTIONS.map((entry) => ({ ...entry, label: t(`section.${entry.key}`) })),
    choose: (next: string) => {
      const target = next as SettingsSection
      if (target === section) return
      if (dirty) setWanted(target)
      else go(target)
    },
    setDirty,
    leaving: wanted !== null,
    stay: () => setWanted(null),
    leave: () => {
      if (wanted) go(wanted)
    },
  }
}
