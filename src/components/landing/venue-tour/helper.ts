import { useState } from 'react'
import { ClipboardList, LayoutDashboard } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { SHOTS } from '@/constants/landing-shots'

const TABS = [
  { key: 'orders', icon: ClipboardList, image: SHOTS.board, phoneImage: SHOTS.boardPhone },
  { key: 'overview', icon: LayoutDashboard, image: SHOTS.overview, phoneImage: SHOTS.overviewPhone },
] as const

type TabKey = (typeof TABS)[number]['key']

export function useVenueTour() {
  const { t } = useTranslation('landing')
  const [active, setActive] = useState<TabKey>('orders')

  return {
    active,
    setActive,
    tab: TABS.find((tab) => tab.key === active) ?? TABS[0],
    options: TABS.map(({ key, icon }) => ({
      value: key,
      label: t(`team.tabs.${key}.label`),
      icon,
    })),
  }
}
