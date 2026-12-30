import { LogOut, Pencil, Trash2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import { Button, ButtonLink } from '@/components/global/button'
import { Modal } from '@/components/global/modal'
import { Skeleton } from '@/components/global/skeleton'
import { StatusBadge } from '@/components/global/status-badge'
import { QrPanel } from '@/components/tables/qr-panel'
import type { QrCode } from '@/types/qr'
import type { FloorTable } from '@/types/table'
import { formatMoney } from '@/utils/format'
import { TABLE_TONE } from '@/utils/tables/status'

import { describeTable, historyLink, sessionText } from './helper'
import type { TableQuestion } from './helper'
import { Amount, Badges, Heading, Manage, Muted, OrderRow, Orders, Section, Stack, Total } from './styled'

export interface TableDrawerProps {
  table: FloorTable | null
  code: QrCode | null
  codeLoading: boolean
  venueName: string
  currency: string
  canManage: boolean
  now: number
  onClose: () => void
  onEdit: () => void
  onAsk: (question: TableQuestion) => void
}

export function TableDrawer({
  table,
  code,
  codeLoading,
  venueName,
  currency,
  canManage,
  now,
  onClose,
  onEdit,
  onAsk,
}: TableDrawerProps) {
  const { t } = useTranslation('tables')
  if (!table) return null
  const busy = table.activeOrders.length > 0

  return (
    <Modal open side="right" size="sm" title={table.label} description={describeTable(table, t)} onClose={onClose}>
      <Stack>
        <Section>
          <Badges>
            <Badge tone={TABLE_TONE[table.status]}>{t(`status.${table.status}`)}</Badge>
            {table.waiterCalled && <Badge tone="warning">{t('tile.waiter')}</Badge>}
          </Badges>
          <Heading>{t('drawer.session')}</Heading>
          <Muted>{sessionText(table, now, t)}</Muted>
          {table.session && (
            <div>
              <Button
                variant="outline"
                size="sm"
                disabled={busy}
                leftIcon={<LogOut aria-hidden />}
                onClick={() => onAsk('release')}
              >
                {t('drawer.release')}
              </Button>
            </div>
          )}
          {table.session && busy && <Muted>{t('drawer.releaseBlocked')}</Muted>}
        </Section>

        <Section>
          <Heading>{t('drawer.orders')}</Heading>
          {busy ? (
            <>
              <Orders>
                {table.activeOrders.map((order) => (
                  <OrderRow key={order.id} to={`/dashboard?order=${order.id}`}>
                    <strong>#{order.orderNumber}</strong>
                    <StatusBadge status={order.status} />
                    <Amount>{formatMoney(order.total, currency)}</Amount>
                  </OrderRow>
                ))}
              </Orders>
              <Total>
                <span>{t('drawer.openTotal')}</span>
                <strong>{formatMoney(table.openTotal, currency)}</strong>
              </Total>
            </>
          ) : (
            <Muted>{t('drawer.noOrders')}</Muted>
          )}
          <div>
            <ButtonLink to={historyLink(table)} variant="ghost" size="sm">
              {t('drawer.history')}
            </ButtonLink>
          </div>
        </Section>

        {canManage && (
          <Section>
            <Heading>{t('drawer.code')}</Heading>
            {codeLoading && <Skeleton height="148px" />}
            {code && <QrPanel code={code} venueName={venueName} onRenew={() => onAsk('renew')} />}
            <Manage>
              <Button variant="outline" size="sm" leftIcon={<Pencil aria-hidden />} onClick={onEdit}>
                {t('drawer.edit')}
              </Button>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Trash2 aria-hidden />}
                onClick={() => onAsk('remove')}
              >
                {t('drawer.remove')}
              </Button>
            </Manage>
          </Section>
        )}
      </Stack>
    </Modal>
  )
}
