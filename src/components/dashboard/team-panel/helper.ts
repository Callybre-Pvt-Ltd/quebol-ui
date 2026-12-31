import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { authApi } from '@/lib/api/auth'
import { useDashboardContext } from '@/hooks/dashboard/context'
import { useAuth } from '@/lib/auth/use-auth'
import { freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import { errorMessage } from '@/utils/error-message'
import { withoutRow } from '@/utils/rows'
import type { PendingInvite, StaffMember, UserRole } from '@/types/auth'

/**
 * Roles a team screen can hand out, most senior first.
 *
 * OWNER is in the list but only offered to an owner: a manager who could promote
 * themselves would make the distinction meaningless, and the API refuses it too.
 */
export const ASSIGNABLE_ROLES: ReadonlyArray<UserRole> = [
  'OWNER',
  'MANAGER',
  'RECEPTION',
  'KITCHEN',
]

/** Owner first, then managers, then the floor — the order people expect. */
const ROLE_ORDER: Record<UserRole, number> = {
  OWNER: 0,
  MANAGER: 1,
  RECEPTION: 2,
  KITCHEN: 3,
}

export function useTeamPanel() {
  const { user } = useAuth()
  const { restaurant } = useDashboardContext()
  // Team is per venue: the roster, the invitations and the right to manage them
  // all belong to the venue on screen, not to the one the actor signed up with.
  const restaurantId = restaurant?.id ?? ''
  const queryClient = useQueryClient()
  const [inviteOpen, setInviteOpen] = useState(false)
  const [busyId, setBusyId] = useState<string | null>(null)

  const query = useQuery({
    queryKey: queryKeys.staff(restaurantId),
    queryFn: () => authApi.listStaff(restaurantId),
    enabled: Boolean(restaurantId),
    staleTime: freshFor.ownAction,
  })

  const invitesQuery = useQuery({
    queryKey: queryKeys.pendingInvites(restaurantId),
    queryFn: () => authApi.listPendingInvites(restaurantId),
    enabled: Boolean(restaurantId),
    staleTime: freshFor.ownAction,
  })

  const refreshTeam = () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.staff(restaurantId) })
    void queryClient.invalidateQueries({ queryKey: queryKeys.pendingInvites(restaurantId) })
  }

  const showStaff = (change: (rows: StaffMember[] | undefined) => StaffMember[]) =>
    queryClient.setQueryData<StaffMember[]>(queryKeys.staff(restaurantId), change)
  const showChange = (id: string, change: Partial<StaffMember>) =>
    showStaff((rows) => (rows ?? []).map((row) => (row.id === id ? { ...row, ...change } : row)))

  const revokeInvite = useMutation({
    mutationFn: (id: string) => authApi.revokeInvite(id, restaurantId),
    onMutate: (id) => setBusyId(id),
    onSuccess: (_result, id) =>
      queryClient.setQueryData<PendingInvite[]>(queryKeys.pendingInvites(restaurantId), (rows) =>
        withoutRow(rows, id),
      ),
    onSettled: () => {
      setBusyId(null)
      refreshTeam()
    },
  })

  const [pendingRemoval, setPendingRemoval] = useState<StaffMember | null>(null)
  const [pendingToggle, setPendingToggle] = useState<StaffMember | null>(null)

  const remove = useMutation({
    mutationFn: (id: string) => authApi.removeStaff(id, restaurantId),
    onSuccess: (_result, id) => {
      setPendingRemoval(null)
      showStaff((rows) => withoutRow(rows, id))
      refreshTeam()
    },
  })

  const setRole = useMutation({
    mutationFn: ({ id, role }: { id: string; role: UserRole }) =>
      authApi.updateStaff(id, { role }, restaurantId),
    onMutate: ({ id }) => setBusyId(id),
    onSuccess: (_member, { id, role }) => showChange(id, { role }),
    onSettled: () => {
      setBusyId(null)
      refreshTeam()
    },
  })

  // Changing a pending invitation's role means issuing a new one: the emailed
  // link encodes the role it was sent for, so the old link must stop working.
  const reinvite = useMutation({
    mutationFn: ({ invite, role }: { invite: PendingInvite; role: UserRole }) =>
      authApi.inviteStaff(
        { email: invite.email, fullName: invite.fullName, role },
        restaurantId,
      ),
    onMutate: ({ invite }) => setBusyId(invite.id),
    onSettled: () => {
      setBusyId(null)
      refreshTeam()
    },
  })

  const setActive = useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      authApi.updateStaff(id, { isActive }, restaurantId),
    onMutate: ({ id }) => setBusyId(id),
    onSuccess: (_member, { id, isActive }) => showChange(id, { isActive }),
    onSettled: () => {
      setBusyId(null)
      void queryClient.invalidateQueries({ queryKey: queryKeys.staff(restaurantId) })
    },
  })

  const members = useMemo(() => {
    const rows: StaffMember[] = query.data ?? []
    return [...rows].sort((a, b) => {
      const byRole = ROLE_ORDER[a.role] - ROLE_ORDER[b.role]
      if (byRole !== 0) return byRole
      return a.fullName.localeCompare(b.fullName)
    })
  }, [query.data])

  const invites: PendingInvite[] = invitesQuery.data ?? []
  const pendingCount = invites.length

  const viewerRole = restaurant?.viewerRole ?? (user?.isSuperAdmin ? 'OWNER' : null)

  return {
    members,
    invites,
    pendingCount,
    revokeInvite: (id: string) => revokeInvite.mutate(id),
    isLoading: (query.isLoading && !query.data) || (invitesQuery.isLoading && !invitesQuery.data),
    isError: query.isError || invitesQuery.isError,
    refetch: () => {
      void query.refetch()
      void invitesQuery.refetch()
    },
    // An owner may not switch themselves off and lock the tenant out.
    currentUserId: user?.id ?? '',
    canManage: viewerRole === 'OWNER' || viewerRole === 'MANAGER',
    restaurantId,
    inviteOpen,
    openInvite: () => setInviteOpen(true),
    closeInvite: () => setInviteOpen(false),
    busyId,
    // Switching somebody off takes their access away mid-shift, so it asks.
    // Switching back on gives something back and needs no ceremony.
    pendingToggle,
    askToggle: (member: StaffMember) => {
      if (!member.isActive) {
        setActive.mutate({ id: member.id, isActive: true })
        return
      }
      setPendingToggle(member)
    },
    cancelToggle: () => {
      if (setActive.isPending) return
      setPendingToggle(null)
    },
    confirmToggle: () => {
      if (!pendingToggle) return
      setActive.mutate(
        { id: pendingToggle.id, isActive: false },
        { onSuccess: () => setPendingToggle(null) },
      )
    },
    toggling: setActive.isPending,
    setRole: (member: StaffMember, role: UserRole) => {
      if (role === member.role) return
      setRole.mutate({ id: member.id, role })
    },
    setInviteRole: (invite: PendingInvite, role: UserRole) => {
      if (role === invite.role) return
      reinvite.mutate({ invite, role })
    },
    /** Only an owner may hand ownership over, so only they see it offered. */
    canAssignOwner: viewerRole === 'OWNER',
    pendingRemoval,
    askRemove: (member: StaffMember) => setPendingRemoval(member),
    cancelRemove: () => {
      setPendingRemoval(null)
      remove.reset()
    },
    confirmRemove: () => {
      if (pendingRemoval) remove.mutate(pendingRemoval.id)
    },
    removing: remove.isPending,
    actionError: setActive.isError
      ? errorMessage(setActive.error)
      : setRole.isError
        ? errorMessage(setRole.error)
        : reinvite.isError
          ? errorMessage(reinvite.error)
          : revokeInvite.isError
            ? errorMessage(revokeInvite.error)
            : remove.isError
              ? errorMessage(remove.error)
              : '',
  }
}

/** Short, unambiguous date for an invitation deadline. */
export function formatInviteDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
}
