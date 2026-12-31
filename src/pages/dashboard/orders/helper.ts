import { useMemo, useState } from 'react'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'

import { CLOSED_STATUSES, OPEN_STATUSES } from '@/constants/order-stage'
import { useDebounced } from '@/hooks/global/use-debounced/helper'
import { useOrderActions } from '@/hooks/orders/use-order-actions/helper'
import { useOrderLive } from '@/hooks/orders/use-order-live/helper'
import { ordersApi } from '@/lib/api/orders'
import type { ListOrdersParams, OrderCountParams } from '@/lib/api/orders'
import { tablesApi } from '@/lib/api/tables'
import { waiterApi } from '@/lib/api/waiter'
import { queueWaiterAck } from '@/lib/offline/actions'
import { connection } from '@/lib/offline/connection'
import { toast } from '@/lib/notify/toast'
import { fallbackPoll, freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { OrderStatus } from '@/types/order'
import type { Restaurant } from '@/types/restaurant'
import type { WaiterCall } from '@/types/waiter'
import { errorMessage } from '@/utils/error-message'
import { withoutRow } from '@/utils/rows'

export const BOARD_FILTERS = [
  'open',
  'PENDING',
  'ACCEPTED',
  'PREPARING',
  'READY',
  'SERVED',
  'COMPLETED',
  'stopped',
  'all',
] as const
const PARCEL_FILTERS = [
  'open',
  'PLACED',
  'ACCEPTED',
  'PREPARING',
  'PACKING',
  'READY_FOR_PICKUP',
  'PICKED_UP',
  'COMPLETED',
  'stopped',
  'all',
] as const
export type BoardFilter = (typeof BOARD_FILTERS)[number] | (typeof PARCEL_FILTERS)[number]

const TYPES = ['ALL', 'DINE_IN', 'PARCEL'] as const
export type TypeFilter = (typeof TYPES)[number]

/** With both kinds on the board, one stage covers the parcel step that means the same. */
const SHARED: Partial<Record<BoardFilter, OrderStatus[]>> = {
  PENDING: ['PENDING', 'PLACED'],
  READY: ['READY', 'READY_FOR_PICKUP'],
  SERVED: ['SERVED', 'PICKED_UP'],
}

export const DATE_FILTERS = ['all', 'today', 'week', 'custom'] as const
export type DateFilter = (typeof DATE_FILTERS)[number]

export type BoardView = 'board' | 'list'

const PAGE_SIZE = 36
const VIEW_KEY = 'quebol.ordersView'
const DAY = 'YYYY-MM-DD'
const STOPPED: OrderStatus[] = ['REJECTED', 'CANCELLED']

function statusesFor(filter: BoardFilter): OrderStatus[] | undefined {
  if (filter === 'all') return undefined
  if (filter === 'open') return OPEN_STATUSES
  if (filter === 'stopped') return STOPPED
  return SHARED[filter] ?? [filter]
}

function countFor(filter: BoardFilter, byStatus: Record<OrderStatus, number> | undefined): number {
  if (!byStatus) return 0
  const statuses = statusesFor(filter) ?? [...OPEN_STATUSES, ...CLOSED_STATUSES]
  return statuses.reduce((sum, status) => sum + (byStatus[status] ?? 0), 0)
}

/** Figures on the overview link straight to the tickets behind them. */
function startFilter(value: string | null): BoardFilter {
  return [...BOARD_FILTERS, ...PARCEL_FILTERS].find((filter) => filter === value) ?? 'open'
}

export function useOrdersPage(restaurant: Restaurant) {
  const { t } = useTranslation(['orders', 'common'])
  const restaurantId = restaurant.id
  const queryClient = useQueryClient()
  const [params, setParams] = useSearchParams()
  const [filter, setFilter] = useState<BoardFilter>(() =>
    startFilter(params.get('status')),
  )
  const [type, setType] = useState<TypeFilter>(
    () => TYPES.find((value) => value === params.get('type')) ?? 'ALL',
  )
  const [search, setSearch] = useState('')
  const [table, setTable] = useState(() => params.get('table') ?? '')
  const [date, setDate] = useState<DateFilter>('all')
  const [from, setFrom] = useState<Dayjs | null>(null)
  const [to, setTo] = useState<Dayjs | null>(null)
  const [page, setPage] = useState(1)
  const [view, setView] = useState<BoardView>(() =>
    localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'board',
  )
  const settledSearch = useDebounced(search.trim())
  const { live, freshIds } = useOrderLive(restaurantId)
  const actions = useOrderActions(restaurantId)

  /** One basis for the list and the counts, so a tab never claims more than it shows. */
  const scope = useMemo<OrderCountParams>(() => {
    const today = dayjs().format(DAY)
    const range =
      date === 'today'
        ? { dateFrom: today, dateTo: today }
        : date === 'week'
          ? { dateFrom: dayjs().subtract(6, 'day').format(DAY), dateTo: today }
          : date === 'custom'
            ? {
                ...(from ? { dateFrom: from.format(DAY) } : {}),
                ...(to ? { dateTo: to.format(DAY) } : {}),
              }
            : {}
    return {
      ...(settledSearch ? { search: settledSearch } : {}),
      ...(type === 'ALL' ? {} : { orderType: type }),
      ...(table ? { tableNumber: table } : {}),
      ...range,
    }
  }, [settledSearch, type, table, date, from, to])

  const listParams = useMemo<ListOrdersParams>(() => {
    const status = statusesFor(filter)
    const working = status?.every((value) => OPEN_STATUSES.includes(value)) ?? false
    return {
      page,
      pageSize: PAGE_SIZE,
      // Whoever has waited longest comes first while there is work to do, which
      // also means a new ticket joins the end instead of pushing every card along.
      sort: working ? 'oldest' : 'newest',
      ...scope,
      ...(status ? { status } : {}),
    }
  }, [scope, filter, page])

  const query = useQuery({
    queryKey: queryKeys.orders(restaurantId, listParams),
    queryFn: () => ordersApi.listForRestaurant(restaurantId, listParams),
    staleTime: freshFor.live,
    refetchInterval: fallbackPoll(live, 20_000),
    placeholderData: keepPreviousData,
  })
  const counts = useQuery({
    queryKey: queryKeys.orderCounts(restaurantId, scope),
    queryFn: () => ordersApi.counts(restaurantId, scope),
    staleTime: freshFor.live,
    refetchInterval: fallbackPoll(live, 20_000),
    placeholderData: keepPreviousData,
  })
  const tables = useQuery({
    queryKey: queryKeys.tables(restaurantId),
    queryFn: () => tablesApi.list(restaurantId),
    staleTime: freshFor.live,
  })
  const waiter = useQuery({
    queryKey: queryKeys.waiterCalls(restaurantId),
    queryFn: () => waiterApi.list(restaurantId),
    staleTime: freshFor.live,
    refetchInterval: fallbackPoll(live, 20_000),
  })

  const ack = useMutation<unknown, unknown, string>({
    mutationFn: async (callId) => {
      if (!connection.online) {
        await queueWaiterAck(restaurantId, callId, t('waiterQueued'))
        return null
      }
      return waiterApi.ack(restaurantId, callId)
    },
    onSuccess: (_result, callId) => {
      queryClient.setQueryData<WaiterCall[]>(queryKeys.waiterCalls(restaurantId), (rows) =>
        withoutRow(rows, callId),
      )
      void queryClient.invalidateQueries({ queryKey: queryKeys.waiterCalls(restaurantId) })
      void queryClient.invalidateQueries({ queryKey: queryKeys.tables(restaurantId) })
    },
    onError: (error) => toast.error(errorMessage(error, t('actionFailed'))),
  })

  /** Any filter change starts again from the first page. */
  const fresh =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value)
      setPage(1)
    }

  const tableNumbers = [
    ...new Set((tables.data ?? []).map((row) => row.tableNumber).filter((value) => value !== null)),
  ]
  const total = query.data?.total ?? 0

  return {
    query,
    orders: query.data?.items ?? [],
    total,
    page,
    pages: Math.max(1, Math.ceil(total / PAGE_SIZE)),
    pageSize: PAGE_SIZE,
    setPage,
    live,
    freshIds,
    actions,
    canCancelOrders: restaurant.viewerRole !== 'KITCHEN',
    filter,
    setFilter: fresh(setFilter),
    type,
    setType: fresh((value: TypeFilter) => {
      setType(value)
      setFilter('open')
    }),
    typeOptions: TYPES.map((value) => ({ value, label: t(`type.${value}`) })),
    filterOptions: (type === 'PARCEL' ? PARCEL_FILTERS : BOARD_FILTERS).map((value) => ({
      value,
      label:
        value === 'open' || value === 'stopped' || value === 'all'
          ? t(`filter.${value}`)
          : t(`common:status.${value}`),
      count: countFor(value, counts.data?.byStatus),
    })),
    search,
    setSearch: fresh(setSearch),
    table,
    setTable: fresh(setTable),
    tableOptions: [
      { value: '', label: t('allTables') },
      ...tableNumbers.map((value) => ({ value, label: t('place.table', { number: value }) })),
    ],
    date,
    setDate: fresh((value: DateFilter) => setDate(value)),
    dateOptions: DATE_FILTERS.map((value) => ({ value, label: t(`date.${value}`) })),
    from,
    setFrom: fresh((value: Dayjs | null) => setFrom(value)),
    to,
    setTo: fresh((value: Dayjs | null) => setTo(value)),
    hasFilters: Boolean(search.trim() || table) || date !== 'all' || filter !== 'open' || type !== 'ALL',
    clearFilters: () => {
      setSearch('')
      setTable('')
      setType('ALL')
      setDate('all')
      setFrom(null)
      setTo(null)
      setFilter('open')
      setPage(1)
    },
    view,
    setView: (value: BoardView) => {
      localStorage.setItem(VIEW_KEY, value)
      setView(value)
    },
    boardKey: JSON.stringify([listParams, view]),
    waiterCalls: waiter.data ?? [],
    ackWaiter: ack.mutate,
    waiterBusy: ack.isPending ? ack.variables : null,
    openOrderId: params.get('order'),
    openOrder: (orderId: string) =>
      setParams((current) => {
        const next = new URLSearchParams(current)
        next.set('order', orderId)
        return next
      }),
    closeOrder: () =>
      setParams((current) => {
        const next = new URLSearchParams(current)
        next.delete('order')
        return next
      }),
  }
}
