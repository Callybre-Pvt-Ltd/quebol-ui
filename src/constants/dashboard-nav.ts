import {
  Armchair,
  ChartNoAxesColumn,
  ClipboardList,
  Clock,
  Gift,
  LayoutDashboard,
  LifeBuoy,
  ScrollText,
  Server,
  Settings,
  Star,
  Store,
  Tag,
  Users,
  UtensilsCrossed,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

import { FLOOR_ROLES, MANAGE_ROLES } from '@/constants/roles'
import type { UserRole } from '@/types/auth'

export type NavBadgeKey = 'pendingOrders' | 'pendingInvites' | 'waitlist' | 'support'

export interface NavEntry {
  to: string
  key: string
  icon: LucideIcon
  exact?: boolean
  badge?: NavBadgeKey
  /** Matched against the role held at the venue on screen, and mirrors the API guards. */
  roles: ReadonlyArray<UserRole>
  /** Hidden while the platform has this feature switched off. */
  feature?: 'offers' | 'guestReviews' | 'onlinePayments'
}

export interface NavSection {
  key: string
  entries: ReadonlyArray<NavEntry>
}

export const VENUE_NAV: ReadonlyArray<NavSection> = [
  {
    key: 'service',
    entries: [
      { to: '/dashboard/home', key: 'overview', icon: LayoutDashboard, roles: MANAGE_ROLES },
      {
        to: '/dashboard',
        key: 'orders',
        icon: ClipboardList,
        exact: true,
        badge: 'pendingOrders',
        roles: FLOOR_ROLES,
      },
      {
        to: '/dashboard/tables',
        key: 'tables',
        icon: Armchair,
        roles: ['OWNER', 'MANAGER', 'RECEPTION'],
      },
    ],
  },
  {
    key: 'catalogue',
    entries: [
      { to: '/dashboard/menu', key: 'menu', icon: UtensilsCrossed, roles: MANAGE_ROLES },
      { to: '/dashboard/offers', key: 'offers', icon: Tag, roles: MANAGE_ROLES, feature: 'offers' },
      {
        to: '/dashboard/ratings',
        key: 'reviews',
        icon: Star,
        roles: FLOOR_ROLES,
        feature: 'guestReviews',
      },
    ],
  },
  {
    key: 'business',
    entries: [
      {
        to: '/dashboard/team',
        key: 'team',
        icon: Users,
        badge: 'pendingInvites',
        roles: MANAGE_ROLES,
      },
      {
        to: '/dashboard/payments',
        key: 'payments',
        icon: Wallet,
        roles: MANAGE_ROLES,
        feature: 'onlinePayments',
      },
      { to: '/dashboard/referrals', key: 'referrals', icon: Gift, roles: MANAGE_ROLES },
      { to: '/dashboard/settings', key: 'settings', icon: Settings, roles: MANAGE_ROLES },
      { to: '/dashboard/help', key: 'help', icon: LifeBuoy, roles: MANAGE_ROLES },
    ],
  },
]

/** Three beside "More": four cells is the most a 360px screen holds. */
export const VENUE_MOBILE_PRIORITY = [
  '/dashboard/home',
  '/dashboard',
  '/dashboard/menu',
  '/dashboard/tables',
  '/dashboard/ratings',
] as const

export type PlatformNavEntry = Omit<NavEntry, 'roles' | 'feature'>

export const PLATFORM_NAV: ReadonlyArray<{
  key: string
  entries: ReadonlyArray<PlatformNavEntry>
}> = [
  {
    key: 'platform',
    entries: [
      { to: '/dashboard/admin', key: 'overview', icon: ChartNoAxesColumn, exact: true },
      { to: '/dashboard/admin/venues', key: 'venues', icon: Store },
      { to: '/dashboard/admin/users', key: 'users', icon: Users },
      { to: '/dashboard/admin/waitlist', key: 'waitlist', icon: Clock, badge: 'waitlist' },
    ],
  },
  {
    key: 'operations',
    entries: [
      { to: '/dashboard/admin/support', key: 'support', icon: LifeBuoy, badge: 'support' },
      { to: '/dashboard/admin/audit', key: 'audit', icon: ScrollText },
      { to: '/dashboard/admin/system', key: 'system', icon: Server },
      { to: '/dashboard/admin/settings', key: 'platformSettings', icon: Settings },
    ],
  },
]

export const PLATFORM_MOBILE_PATHS = [
  '/dashboard/admin',
  '/dashboard/admin/venues',
  '/dashboard/admin/users',
] as const

export function badgeText(count: number): string {
  return count > 99 ? '99+' : String(count)
}
