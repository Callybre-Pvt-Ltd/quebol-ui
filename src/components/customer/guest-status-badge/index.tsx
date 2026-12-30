import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import { ORDER_STATUS_VISUAL } from '@/constants/order-status'
import type { OrderStatus } from '@/types/order'

/** The stage in a guest's words. "New" means something to the kitchen, not to a table. */
export function GuestStatusBadge({ status }: { status: OrderStatus }) {
  const { t } = useTranslation('guest')
  const { tone, icon: Icon } = ORDER_STATUS_VISUAL[status]
  return (
    <Badge tone={tone === 'ink' ? 'info' : tone} icon={<Icon aria-hidden />}>
      {t(`track.steps.${status}`)}
    </Badge>
  )
}
