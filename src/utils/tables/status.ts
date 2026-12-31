import type { Tone } from '@/styles/theme'
import type { QrCode } from '@/types/qr'
import type { FloorTable, TableStatus } from '@/types/table'

export const TABLE_STATUSES: ReadonlyArray<TableStatus> = ['ATTENTION', 'ORDERING', 'SEATED', 'FREE']

export const TABLE_TONE: Record<TableStatus, Tone> = {
  ATTENTION: 'ink',
  ORDERING: 'brand',
  SEATED: 'info',
  FREE: 'neutral',
}

export function tableNumberOf(table: Pick<FloorTable, 'tableNumber' | 'roomNumber'>): string {
  return table.roomNumber ?? table.tableNumber ?? ''
}

/** A table as its code describes it, keeping what is happening there now. */
export function tableFromCode(code: QrCode, current?: FloorTable): FloorTable {
  return {
    status: 'FREE',
    session: null,
    activeOrders: [],
    openTotal: 0,
    ordersToday: 0,
    waiterCalled: false,
    ...current,
    id: code.id,
    label: code.label,
    tableNumber: code.tableNumber,
    roomNumber: code.roomNumber,
    kind: code.kind === 'ROOM' ? 'ROOM' : 'TABLE',
    seats: code.seats ?? null,
    area: code.area ?? null,
  }
}

/** "Table 10" comes after "Table 9", not after "Table 1". */
export function byNumber(a: FloorTable, b: FloorTable): number {
  return (tableNumberOf(a) || a.label).localeCompare(tableNumberOf(b) || b.label, undefined, {
    numeric: true,
  })
}

/** Named areas in order, with tables that have none at the end. */
export function groupByArea(rows: ReadonlyArray<FloorTable>): { area: string | null; tables: FloorTable[] }[] {
  const groups = new Map<string, FloorTable[]>()
  for (const row of [...rows].sort(byNumber)) {
    const area = row.area?.trim() ?? ''
    groups.set(area, [...(groups.get(area) ?? []), row])
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (a === '' ? 1 : b === '' ? -1 : a.localeCompare(b)))
    .map(([area, tables]) => ({ area: area || null, tables }))
}
