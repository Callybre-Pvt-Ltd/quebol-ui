import { useCallback, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { NEW_CATEGORY } from '@/components/menu/import-row/helper'
import { useScanReview } from '@/hooks/menu/use-scan-review/helper'
import type { MenuCategoryGroup, MenuItem, MenuScanJob } from '@/types/menu'
import { errorMessage } from '@/utils/error-message'
import { normaliseName } from '@/utils/menu/dish-filters'

const CHUNK = 100
/** Stands for "every ticked row" where a single row id is otherwise expected. */
const TICKED = '__ticked__'

export interface ImportReviewProps {
  restaurantId: string
  job: MenuScanJob
  groups: MenuCategoryGroup[]
  dishes: MenuItem[]
  onApplied: () => void
  onDone: () => void
}

export function useImportReview({
  restaurantId,
  job,
  groups,
  dishes,
  onApplied,
}: ImportReviewProps) {
  const { t } = useTranslation('menuManager')
  const review = useScanReview({ restaurantId, job, dishes, onApplied })
  const [shown, setShown] = useState(CHUNK)
  const [naming, setNaming] = useState<{ target: string; name: string } | null>(null)
  const [discarding, setDiscarding] = useState(false)
  const { tally, rows } = review

  const existing = useMemo(
    () => groups.flatMap((group) => (group.id ? [group.name] : [])),
    [groups],
  )
  // Joined so the list keeps its identity while only names and prices are typed.
  const incoming = [...new Set(rows.map((row) => row.category.trim()))].join('\n')
  const categoryOptions = useMemo(() => {
    const fresh = incoming.split('\n').filter((name) => name && !existing.includes(name))
    const known = new Set(existing.map(normaliseName))
    return [
      ...existing.map((name) => ({ value: name, label: name })),
      ...fresh.map((name) => ({
        value: name,
        label: known.has(normaliseName(name)) ? name : t('import.newTag', { name }),
      })),
      { value: NEW_CATEGORY, label: t('import.newCategory') },
    ]
  }, [existing, incoming, t])

  const nameFor = useCallback((target: string) => setNaming({ target, name: '' }), [])

  const leftOver = rows.length - (tally?.failed ?? 0)
  const summary = tally
    ? [
        tally.skipped > 0 && t('import.skipped', { count: tally.skipped }),
        tally.failed > 0 && t('import.failed', { count: tally.failed }),
        leftOver > 0 && t('import.leftOver', { count: leftOver }),
      ]
        .filter(Boolean)
        .join(' ')
    : ''

  return {
    review,
    summary,
    categoryOptions,
    shownRows: review.visible.slice(0, shown),
    moreRows: Math.max(0, review.visible.length - shown),
    showMore: () => setShown((current) => current + CHUNK),
    nameFor,
    naming,
    typeName: (name: string) => setNaming((current) => current && { ...current, name }),
    stopNaming: () => setNaming(null),
    applyName: (event: FormEvent) => {
      event.preventDefault()
      const name = naming?.name.trim()
      if (!naming || !name) return
      if (naming.target === TICKED) review.setCategory(name)
      else review.updateRow(naming.target, { category: name })
      setNaming(null)
    },
    setCategoryForTicked: (value: string) =>
      value === NEW_CATEGORY ? nameFor(TICKED) : review.setCategory(value),
    addRow: () => review.addRow(existing[0] ?? ''),
    applyError: review.applyError ? errorMessage(review.applyError, t('import.applyFailed')) : '',
    discarding,
    askDiscard: () => setDiscarding(true),
    keep: () => setDiscarding(false),
  }
}
