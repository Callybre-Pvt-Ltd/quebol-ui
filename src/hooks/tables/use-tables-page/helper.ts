import { useMemo, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'

import { useRoleAllowed } from '@/components/dashboard/role-gate/helper'
import { MANAGE_ROLES } from '@/constants/roles'
import { useNow } from '@/hooks/global/use-now/helper'
import { useOrderLive } from '@/hooks/orders/use-order-live/helper'
import { qrApi } from '@/lib/api/qr'
import { tablesApi } from '@/lib/api/tables'
import { toast } from '@/lib/notify/toast'
import { fallbackPoll, freshFor } from '@/lib/query/cache'
import { queryKeys } from '@/lib/query/keys'
import type { QrCode } from '@/types/qr'
import type { Restaurant } from '@/types/restaurant'
import type { FloorTable, TableStatus } from '@/types/table'
import { errorMessage } from '@/utils/error-message'
import { withRow, withoutRow } from '@/utils/rows'
import { printHtml } from '@/utils/orders/print'
import { codeSheetHtml } from '@/utils/tables/print'
import { TABLE_STATUSES, groupByArea, tableFromCode } from '@/utils/tables/status'

export type TableFilter = 'all' | TableStatus

export function useTablesPage(restaurant: Restaurant) {
  const { t } = useTranslation('tables')
  const queryClient = useQueryClient()
  const restaurantId = restaurant.id
  const { allowed: canManage } = useRoleAllowed(MANAGE_ROLES)
  const [filter, setFilter] = useState<TableFilter>('all')
  const [openId, setOpenId] = useState<string | null>(null)
  const [form, setForm] = useState<{ open: boolean; table: FloorTable | null }>({ open: false, table: null })
  const [asking, setAsking] = useState<'release' | 'remove' | 'renew' | null>(null)
  const { live } = useOrderLive(restaurantId)
  const now = useNow()

  const query = useQuery({
    queryKey: queryKeys.tables(restaurantId),
    queryFn: () => tablesApi.list(restaurantId),
    staleTime: freshFor.live,
    // A guest checking in sends no order event, so this also refreshes slowly while live.
    refetchInterval: fallbackPoll(live, 20_000) || 45_000,
  })
  // Holds the links that open a table, so only the people who manage codes ask for it.
  const codes = useQuery({
    queryKey: queryKeys.qr(restaurantId),
    queryFn: () => qrApi.list(restaurantId),
    enabled: canManage,
    staleTime: freshFor.ownAction,
  })

  const tables = useMemo(() => query.data ?? [], [query.data])
  const selected = tables.find((row) => row.id === openId) ?? null
  const groups = useMemo(
    () => groupByArea(filter === 'all' ? tables : tables.filter((row) => row.status === filter)),
    [tables, filter],
  )

  const refresh = () => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.tables(restaurantId) })
    void queryClient.invalidateQueries({ queryKey: queryKeys.qr(restaurantId) })
    void queryClient.invalidateQueries({ queryKey: queryKeys.publishReadiness(restaurantId) })
  }
  const showTables = (change: (rows: FloorTable[] | undefined) => FloorTable[]) =>
    queryClient.setQueryData<FloorTable[]>(queryKeys.tables(restaurantId), change)
  const showCodes = (change: (rows: QrCode[] | undefined) => QrCode[]) =>
    queryClient.setQueryData<QrCode[]>(queryKeys.qr(restaurantId), change)
  /** Puts saved codes on the floor plan at once, then checks with the server. */
  const saved = (rows: QrCode[]) => {
    showTables((current) =>
      rows.reduce<FloorTable[]>(
        (next, code) => withRow(next, tableFromCode(code, next.find((row) => row.id === code.id))),
        current ?? [],
      ),
    )
    showCodes((current) => rows.reduce<QrCode[]>(withRow, current ?? []))
    refresh()
  }
  const failed = (error: unknown) => toast.error(errorMessage(error))

  const release = useMutation({
    mutationFn: (table: FloorTable) => tablesApi.release(restaurantId, table.id),
    onSuccess: (_result, table) => {
      toast.success(t('drawer.released', { label: table.label }))
      setAsking(null)
      showTables((rows) =>
        withRow(rows, { ...table, status: 'FREE', session: null, waiterCalled: false }),
      )
      refresh()
    },
    onError: failed,
  })
  const remove = useMutation({
    mutationFn: (table: FloorTable) => qrApi.remove(restaurantId, table.id),
    onSuccess: (_result, table) => {
      toast.success(t('drawer.removed', { label: table.label }))
      setAsking(null)
      setOpenId(null)
      showTables((rows) => withoutRow(rows, table.id))
      showCodes((rows) => withoutRow(rows, table.id))
      refresh()
    },
    onError: failed,
  })
  const renew = useMutation({
    mutationFn: (table: FloorTable) => qrApi.regenerate(restaurantId, table.id),
    onSuccess: (code) => {
      toast.success(t('code.renewed'))
      setAsking(null)
      saved([code])
    },
    onError: failed,
  })
  const actions = { release, remove, renew }

  return {
    t,
    now,
    query,
    canManage,
    tables,
    groups,
    hasAreas: tables.some((row) => row.area),
    filter,
    setFilter,
    filterOptions: (['all', ...TABLE_STATUSES] as const).map((value) => ({
      value,
      label: t(`filter.${value}`),
      count: value === 'all' ? tables.length : tables.filter((row) => row.status === value).length,
    })),
    selected,
    selectedCode: codes.data?.find((code) => code.id === openId) ?? null,
    codesLoading: codes.isLoading,
    openTable: (table: FloorTable) => setOpenId(table.id),
    closeTable: () => setOpenId(null),
    form,
    openAdd: () => setForm({ open: true, table: null }),
    openEdit: () => setForm({ open: true, table: selected }),
    closeForm: () => setForm((current) => ({ ...current, open: false })),
    formSaved: saved,
    asking,
    ask: setAsking,
    cancelAsk: () => setAsking(null),
    confirmAsk: () => {
      if (asking && selected) actions[asking].mutate(selected)
    },
    working: release.isPending || remove.isPending || renew.isPending,
    canPrint: (codes.data ?? []).some((code) => code.kind !== 'REVIEW'),
    printAll: () =>
      printHtml(
        codeSheetHtml(
          restaurant.name,
          (codes.data ?? [])
            .filter((code) => code.kind !== 'REVIEW')
            .sort((a, b) => a.label.localeCompare(b.label, undefined, { numeric: true }))
            .map((code) => ({
              label: code.label,
              imageDataUrl: code.imageDataUrl,
              caption: t('code.scan'),
            })),
        ),
      ),
  }
}
