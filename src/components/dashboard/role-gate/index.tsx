import { Navigate, Outlet } from 'react-router-dom'

import { Skeleton } from '@/components/global/skeleton'
import { useDashboardContext } from '@/hooks/dashboard/context'
import type { UserRole } from '@/types/auth'

import { useRoleAllowed } from './helper'

interface RoleGateProps {
  roles: ReadonlyArray<UserRole>
}

/**
 * Blocks a dashboard route the current venue role does not permit.
 *
 * The nav already hides these destinations, but hiding a link is presentation,
 * not access control: a bookmark, a typed URL, or a back button all reach the
 * screen anyway. The API refuses the data either way — this stops the person
 * landing on a broken page to find that out.
 */
export function RoleGate({ roles }: RoleGateProps) {
  const { allowed, pending } = useRoleAllowed(roles)
  // Outlet context does not fall through a nested route on its own. This gate
  // sits between the dashboard layout and the page, so without re-providing it
  // every gated screen would read `undefined` where the venue should be.
  const context = useDashboardContext()

  if (pending) return <Skeleton height="240px" />
  if (!allowed) return <Navigate to="/dashboard" replace />
  return <Outlet context={context} />
}
