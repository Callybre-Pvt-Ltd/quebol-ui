import type { ReactNode } from 'react'

import { Skeleton } from '@/components/global/skeleton'

import { openRowOnKey } from './helper'
import { Cell, HeadCell, Row, Scroller, Table } from './styled'

export interface DataColumn<T> {
  key: string
  header: string
  render: (row: T) => ReactNode
  align?: 'left' | 'right'
  width?: string
  /** Leads the stacked card on a phone, with no label in front of it. */
  primary?: boolean
  /** Left out of the phone card when it only repeats something. */
  hideOnPhone?: boolean
}

export interface DataTableProps<T> {
  label: string
  columns: ReadonlyArray<DataColumn<T>>
  rows: ReadonlyArray<T>
  rowKey: (row: T) => string
  onRowClick?: (row: T) => void
  loading?: boolean
  /** Shown in place of the table when there are no rows. */
  empty?: ReactNode
}

const LOADING_ROWS = ['a', 'b', 'c', 'd', 'e', 'f']

/** Columns on a wide screen, a stack of labelled cards on a phone. Never scrolls the page sideways. */
export function DataTable<T>({
  label,
  columns,
  rows,
  rowKey,
  onRowClick,
  loading = false,
  empty,
}: DataTableProps<T>) {
  if (!loading && rows.length === 0 && empty) return <>{empty}</>
  return (
    <Scroller>
      <Table aria-label={label} aria-busy={loading}>
        <thead>
          <tr>
            {columns.map((column) => (
              <HeadCell key={column.key} scope="col" $align={column.align} $width={column.width}>
                {column.header}
              </HeadCell>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? LOADING_ROWS.map((key) => (
                <Row key={key}>
                  {columns.map((column) => (
                    <Cell key={column.key} $primary={column.primary} $hidePhone={column.hideOnPhone}>
                      <Skeleton width="70%" height="14px" />
                    </Cell>
                  ))}
                </Row>
              ))
            : rows.map((row) => (
                <Row
                  key={rowKey(row)}
                  $clickable={Boolean(onRowClick)}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  onKeyDown={onRowClick ? (event) => openRowOnKey(event, () => onRowClick(row)) : undefined}
                >
                  {columns.map((column) => (
                    <Cell
                      key={column.key}
                      data-label={column.primary ? undefined : column.header}
                      $align={column.align}
                      $primary={column.primary}
                      $hidePhone={column.hideOnPhone}
                    >
                      {column.render(row)}
                    </Cell>
                  ))}
                </Row>
              ))}
        </tbody>
      </Table>
    </Scroller>
  )
}
