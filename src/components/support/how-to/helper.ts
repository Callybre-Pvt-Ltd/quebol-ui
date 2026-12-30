import { usePlatformStatus } from '@/hooks/global/use-platform-status/helper'
import type { PlatformFeatures } from '@/types/platform'

interface Guide {
  key: string
  to: string
  feature?: keyof PlatformFeatures
}

const GUIDES: ReadonlyArray<Guide> = [
  { key: 'tables', to: '/dashboard/tables' },
  { key: 'orders', to: '/dashboard' },
  { key: 'scan', to: '/dashboard/menu', feature: 'aiMenuScan' },
  { key: 'soldOut', to: '/dashboard/menu' },
  { key: 'pause', to: '/dashboard/settings' },
  { key: 'team', to: '/dashboard/team' },
  { key: 'offers', to: '/dashboard/offers', feature: 'offers' },
  { key: 'payments', to: '/dashboard/payments', feature: 'onlinePayments' },
]

/** Nothing is explained that is switched off for everybody. */
export function useGuides(): ReadonlyArray<Guide> {
  const { features } = usePlatformStatus()
  return GUIDES.filter((guide) => !guide.feature || features[guide.feature])
}
