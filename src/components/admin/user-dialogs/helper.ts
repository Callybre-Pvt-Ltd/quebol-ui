import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import type { ActionMenuItem } from '@/components/global/action-menu/helper'
import { useCopy } from '@/hooks/admin/use-copy/helper'
import { adminApi } from '@/lib/api/admin'
import { useAuth } from '@/lib/auth/use-auth'
import type { WaitlistUser } from '@/types/auth'
import { userStatus } from '@/utils/admin/status'

export type UserChange = 'approve' | 'reject' | 'lock' | 'unlock' | 'promote' | 'demote'

export interface OpenUserDialog {
  kind: UserChange
  user: WaitlistUser
}

export const POWERS = ['venues', 'users', 'support', 'settings'] as const

export const USER_CHANGES: Record<
  UserChange,
  {
    run: (id: string, reason: string) => Promise<unknown>
    danger?: boolean
    reason?: 'required' | 'optional'
  }
> = {
  approve: { run: (id) => adminApi.approve(id) },
  reject: { run: (id) => adminApi.rejectWaitlist(id), danger: true },
  lock: {
    run: (id, reason) => adminApi.setUserActive(id, false, reason),
    danger: true,
    reason: 'required',
  },
  unlock: {
    run: (id, reason) => adminApi.setUserActive(id, true, reason || undefined),
    reason: 'optional',
  },
  promote: { run: (id) => adminApi.setPlatformRole(id, 'SUPER_ADMIN'), danger: true },
  demote: { run: (id) => adminApi.setPlatformRole(id, 'USER'), danger: true },
}

/** What can be done to an account, from any list it appears in or from its own page. */
export function useUserActions() {
  const { t } = useTranslation('admin')
  const navigate = useNavigate()
  const copy = useCopy()
  const { user: me } = useAuth()
  const [dialog, setDialog] = useState<OpenUserDialog | null>(null)
  const isSelf = (user: WaitlistUser) => user.id === me?.id

  const item = (id: string, extra?: Partial<ActionMenuItem>): ActionMenuItem => ({
    id,
    label: t(`userAction.${id}`),
    ...extra,
  })

  return {
    dialog,
    close: useCallback(() => setDialog(null), []),
    isSelf,
    /** Why the riskier actions are greyed out, when they are. */
    limits: (user: WaitlistUser): string | null => {
      if (isSelf(user)) return t('userAction.ownRole')
      if (user.isSuperAdmin) return t('userAction.adminLock')
      if (!user.isActive) return t('userAction.lockedPromote')
      return null
    },
    items: (user: WaitlistUser, inList: boolean): ActionMenuItem[] => {
      const status = userStatus(user)
      const self = isSelf(user)
      return [
        ...(inList ? [item('view')] : []),
        ...(status === 'WAITLIST' ? [item('approve')] : []),
        item('copyEmail'),
        ...(user.phone ? [item('copyPhone')] : []),
        ...(user.isSuperAdmin
          ? [item('demote', { danger: true, disabled: self })]
          : [item('promote', { disabled: self || !user.isActive })]),
        ...(status === 'WAITLIST' ? [item('reject', { danger: true })] : []),
        ...(status === 'LOCKED' ? [item('unlock')] : []),
        ...(status === 'ACTIVE'
          ? [item('lock', { danger: true, disabled: self || user.isSuperAdmin })]
          : []),
      ]
    },
    pick: (id: string, user: WaitlistUser) => {
      if (id === 'view') navigate(`/dashboard/admin/users/${user.id}`)
      else if (id === 'copyEmail') copy(user.email)
      else if (id === 'copyPhone') copy(user.phone ?? '')
      else if (id in USER_CHANGES) setDialog({ kind: id as UserChange, user })
    },
  }
}
