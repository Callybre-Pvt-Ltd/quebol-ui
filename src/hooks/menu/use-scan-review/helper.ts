import { useCallback, useEffect, useMemo, useState } from 'react'
import { useMutation } from '@tanstack/react-query'

import { menuApi } from '@/lib/api/menu'
import type { MenuItem, MenuScanApplied, MenuScanJob, MenuScanRow } from '@/types/menu'
import type { Diet } from '@/utils/menu/dish-form'
import { normaliseName } from '@/utils/menu/dish-filters'
import { readScanDraft, writeScanDraft } from '@/utils/menu/job-persistence'
import { blankRow, findDuplicates, rowProblems, toApplyRow, toReviewRow } from '@/utils/menu/scan-rows'
import type { ReviewRow } from '@/utils/menu/scan-rows'

export const REVIEW_VIEWS = ['all', 'attention', 'duplicate', 'unticked'] as const
export type ReviewView = (typeof REVIEW_VIEWS)[number]

export interface ImportTally {
  created: number
  skipped: number
  failed: number
}

interface Draft {
  rows: ReviewRow[]
  tally: ImportTally | null
}

const SAVE_DELAY = 400

function namesOf(dishes: MenuItem[]): Set<string> {
  return new Set(dishes.map((dish) => normaliseName(dish.name)))
}

/** Repeats and unreadable lines start unticked: adding those has to be a choice. */
function firstRows(source: MenuScanRow[], dishes: MenuItem[]): ReviewRow[] {
  const rows = source.map(toReviewRow)
  const repeats = findDuplicates(rows, namesOf(dishes))
  return rows.map((row) => ({
    ...row,
    selected: !repeats.has(row.rowId) && row.confidence !== 'LOW',
  }))
}

interface Options {
  restaurantId: string
  job: MenuScanJob
  dishes: MenuItem[]
  onApplied: () => void
}

/** The rows a scan proposed, edited until somebody approves them. */
export function useScanReview({ restaurantId, job, dishes, onApplied }: Options) {
  const [draft, setDraft] = useState<Draft>(
    () =>
      readScanDraft<Draft>(restaurantId, job.jobId) ?? {
        rows: firstRows(job.result?.rows ?? [], dishes),
        tally: null,
      },
  )
  const [view, setViewName] = useState<ReviewView>('all')
  /** Rows found when the view was opened, so one being fixed does not vanish mid-word. */
  const [found, setFound] = useState<ReadonlySet<string> | null>(null)
  const [checked, setChecked] = useState(false)
  const { rows, tally } = draft

  useEffect(() => {
    const id = window.setTimeout(() => writeScanDraft(restaurantId, job.jobId, draft), SAVE_DELAY)
    return () => window.clearTimeout(id)
  }, [restaurantId, job.jobId, draft])

  const onMenu = useMemo(() => namesOf(dishes), [dishes])
  const duplicates = useMemo(() => findDuplicates(rows, onMenu), [rows, onMenu])
  const problems = useMemo(
    () => new Map(rows.map((row) => [row.rowId, rowProblems(row)] as const)),
    [rows],
  )
  const selected = rows.filter((row) => row.selected)
  const blocked = selected.filter((row) => (problems.get(row.rowId)?.length ?? 0) > 0)

  const inView = (row: ReviewRow, target: ReviewView): boolean => {
    if (target === 'attention') {
      return (
        (problems.get(row.rowId)?.length ?? 0) > 0 ||
        row.failure !== null ||
        row.confidence === 'LOW' ||
        row.confidence === 'MEDIUM'
      )
    }
    if (target === 'duplicate') return duplicates.has(row.rowId)
    return target === 'unticked' ? !row.selected : true
  }
  const setView = (target: ReviewView) => {
    setViewName(target)
    setFound(
      target === 'all'
        ? null
        : new Set(rows.filter((row) => inView(row, target)).map((row) => row.rowId)),
    )
  }
  const visible = found ? rows.filter((row) => found.has(row.rowId)) : rows
  const visibleTicked = visible.filter((row) => row.selected).length

  const setRows = useCallback(
    (change: (rows: ReviewRow[]) => ReviewRow[]) =>
      setDraft((current) => ({ ...current, rows: change(current.rows) })),
    [],
  )
  const updateRow = useCallback(
    (rowId: string, patch: Partial<ReviewRow>) =>
      setRows((current) =>
        current.map((row) => (row.rowId === rowId ? { ...row, failure: null, ...patch } : row)),
      ),
    [setRows],
  )
  const removeRow = useCallback(
    (rowId: string) => setRows((current) => current.filter((row) => row.rowId !== rowId)),
    [setRows],
  )
  const patchTicked = (patch: Partial<ReviewRow>) =>
    setRows((current) =>
      current.map((row) => (row.selected ? { ...row, ...patch, failure: null } : row)),
    )

  const apply = useMutation({
    mutationFn: (sent: ReviewRow[]): Promise<MenuScanApplied> =>
      menuApi.applyMenuScan(
        restaurantId,
        sent.map(toApplyRow),
        // Ticking a repeat is asking for it. Otherwise the server still guards
        // against a dish somebody else added while this was being reviewed.
        !sent.some((row) => duplicates.has(row.rowId)),
      ),
    onSuccess: (result, sent) => {
      const reasons = new Map(result.failed.map((row) => [row.rowId, row.reason]))
      const sentIds = new Set(sent.map((row) => row.rowId))
      setDraft((current) => ({
        rows: current.rows
          .filter((row) => !sentIds.has(row.rowId) || reasons.has(row.rowId))
          .map((row) => ({ ...row, failure: reasons.get(row.rowId) ?? null })),
        tally: {
          created: (current.tally?.created ?? 0) + result.created,
          skipped: (current.tally?.skipped ?? 0) + result.skipped,
          failed: result.failed.length,
        },
      }))
      setView('all')
      setChecked(false)
      if (result.created > 0) onApplied()
    },
  })

  return {
    rows,
    visible,
    view,
    setView,
    counts: Object.fromEntries(
      REVIEW_VIEWS.map((target) => [target, rows.filter((row) => inView(row, target)).length]),
    ) as Record<ReviewView, number>,
    duplicates,
    /** Problems are pointed out once somebody has tried to add the dishes. */
    checked,
    blocked: blocked.length,
    selectedCount: selected.length,
    allVisibleTicked: visible.length > 0 && visibleTicked === visible.length,
    someVisibleTicked: visibleTicked > 0,
    /** Saying "clear" next to every row of a spreadsheet tells nobody anything. */
    showConfidence: rows.some((row) => row.confidence !== null && row.confidence !== 'HIGH'),
    updateRow,
    removeRow,
    addRow: (category: string) => {
      setView('all')
      setRows((current) => [blankRow(category), ...current])
    },
    toggleVisible: () => {
      const ids = new Set(visible.map((row) => row.rowId))
      const next = visibleTicked !== visible.length
      setRows((current) =>
        current.map((row) => (ids.has(row.rowId) ? { ...row, selected: next } : row)),
      )
    },
    setCategory: (category: string) => patchTicked({ category }),
    setDiet: (diet: Diet) => patchTicked({ diet }),
    tally,
    applying: apply.isPending,
    applyError: apply.error,
    submit: () => {
      if (blocked.length > 0) {
        setChecked(true)
        setView('attention')
        return
      }
      if (selected.length > 0) apply.mutate(selected)
    },
  }
}

export type ScanReviewState = ReturnType<typeof useScanReview>
