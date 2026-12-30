import { useState } from 'react'

import type { SelectOption } from '@/components/global/select'
import { localKey } from '@/utils/menu/local-key'
import type { ReviewOption, ReviewRow, RowDuplicate } from '@/utils/menu/scan-rows'
import { rowProblems } from '@/utils/menu/scan-rows'

/** The choice in a category list that asks for a name instead. */
export const NEW_CATEGORY = '__new__'

export interface ImportRowProps {
  row: ReviewRow
  duplicate: RowDuplicate | null
  showProblems: boolean
  showConfidence: boolean
  categoryOptions: SelectOption[]
  onChange: (rowId: string, patch: Partial<ReviewRow>) => void
  onRemove: (rowId: string) => void
  onNewCategory: (rowId: string) => void
}

export function useImportRow({ row, showProblems, onChange, onNewCategory }: ImportRowProps) {
  const [open, setOpen] = useState(false)
  const problems = rowProblems(row)
  const inDetails = problems.some((problem) => ['sizeName', 'sizePrice', 'addon'].includes(problem))
  const change = (patch: Partial<ReviewRow>) => onChange(row.rowId, patch)

  return {
    open: open || (row.selected && showProblems && inDetails),
    toggle: () => setOpen((current) => !current),
    /** An unticked row is not going anywhere, so what is wrong with it can wait. */
    problems: row.selected && showProblems ? problems : [],
    change,
    pickCategory: (value: string) =>
      value === NEW_CATEGORY ? onNewCategory(row.rowId) : change({ category: value }),
    addSize: () =>
      change({
        sizes: [
          ...row.sizes,
          { key: localKey('option'), name: '', price: row.sizes.length === 0 ? row.price : '' },
        ],
      }),
    setSizes: (sizes: ReviewOption[]) =>
      change(sizes.length === 0 ? { sizes, price: row.sizes[0]?.price ?? '' } : { sizes }),
    setAddons: (addons: ReviewOption[]) => change({ addons }),
  }
}

export function sizeSummary(row: ReviewRow): string {
  return row.sizes.map((size) => [size.name, size.price].filter(Boolean).join(' ')).join(', ')
}
