import type { UserRole } from '@/types/auth'

/** Runs the venue: menu, pricing, QR, staff, settings, plan. */
export const MANAGE_ROLES: ReadonlyArray<UserRole> = ['OWNER', 'MANAGER']

/** Works a shift here, whatever the job. */
export const FLOOR_ROLES: ReadonlyArray<UserRole> = [
  'OWNER',
  'MANAGER',
  'RECEPTION',
  'KITCHEN',
]
