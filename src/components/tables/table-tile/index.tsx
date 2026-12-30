import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/global/badge'
import type { FloorTable } from '@/types/table'
import { formatMoney } from '@/utils/format'
import { TABLE_TONE } from '@/utils/tables/status'

import { elapsed, footText } from './helper'
import { Foot, Lines, Name, Strong, Tile, Top } from './styled'

export interface TableTileProps {
  table: FloorTable
  now: number
  currency: string
  onOpen: (table: FloorTable) => void
}

export function TableTile({ table, now, currency, onOpen }: TableTileProps) {
  const { t } = useTranslation('tables')

  return (
    <Tile type="button" $alert={table.status === 'ATTENTION'} onClick={() => onOpen(table)}>
      <Top>
        <Name>{table.label}</Name>
        <Badge tone={TABLE_TONE[table.status]}>{t(`status.${table.status}`)}</Badge>
      </Top>
      <Lines>
        {table.waiterCalled && <Strong>{t('tile.waiter')}</Strong>}
        {table.session && (
          <span>
            {table.session.guestName}, {elapsed(table.session.since, now)}
          </span>
        )}
        {table.seats !== null && <span>{t('tile.seats', { count: table.seats })}</span>}
      </Lines>
      <Foot>
        {footText(table, t)}
        {table.openTotal > 0 && <strong>{formatMoney(table.openTotal, currency)}</strong>}
      </Foot>
    </Tile>
  )
}
