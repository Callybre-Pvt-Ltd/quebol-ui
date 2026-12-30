import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import type { AdminUser } from '@/types/admin'
import { USER_STATUS_TONE, userStatus } from '@/utils/admin/status'

export function UserStatus({
  user,
}: {
  user: Pick<AdminUser, 'isActive' | 'isSuperAdmin' | 'approvalStatus'>
}) {
  const { t } = useTranslation('admin')
  const status = userStatus(user)
  return <Badge tone={USER_STATUS_TONE[status]}>{t(`users.status.${status}`)}</Badge>
}
