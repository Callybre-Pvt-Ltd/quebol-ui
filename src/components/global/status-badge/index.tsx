import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import { ORDER_STATUS_VISUAL } from '@/constants/order-status'
import type { OrderStatus } from '@/types/order'

export function StatusBadge({ status }: { status: OrderStatus }) {
  const { t } = useTranslation('common')
  const visual = ORDER_STATUS_VISUAL[status]
  const Icon = visual.icon
  return (
    <Badge tone={visual.tone} icon={<Icon aria-hidden />}>
      {t(`status.${status}`)}
    </Badge>
  )
}
