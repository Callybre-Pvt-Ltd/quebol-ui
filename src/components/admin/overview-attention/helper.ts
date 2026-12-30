import { CircleAlert, Clock, LifeBuoy, Store } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { AdminOverview } from '@/types/admin'

export interface AttentionItem {
  key: 'waitlist' | 'support' | 'failures' | 'suspended'
  count: number
  to: string
  icon: LucideIcon
}

/** Only what somebody has to act on. Anything at zero stays out of the way. */
export function attentionItems(overview: AdminOverview): AttentionItem[] {
  const items: AttentionItem[] = [
    { key: 'waitlist', count: overview.waitlist, to: '/dashboard/admin/waitlist', icon: Clock },
    { key: 'support', count: overview.openSupport, to: '/dashboard/admin/support', icon: LifeBuoy },
    { key: 'failures', count: overview.failures24H, to: '/dashboard/admin/system', icon: CircleAlert },
    {
      key: 'suspended',
      count: overview.venues.suspended,
      to: '/dashboard/admin/venues?status=SUSPENDED',
      icon: Store,
    },
  ]
  return items.filter((item) => item.count > 0)
}
