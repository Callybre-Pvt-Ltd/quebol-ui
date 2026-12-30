import type {
  ApplyScanRow,
  MenuScanRow,
  ScanConfidence,
  ScannedOption,
  ScanRowFailure,
} from '@/types/menu'
import type { Diet } from '@/utils/menu/dish-form'
import { normaliseName } from '@/utils/menu/dish-filters'
import { localKey } from '@/utils/menu/local-key'
import { parsePrice } from '@/utils/menu/price'

export interface ReviewOption {
  key: string
  name: string
  price: string
}

/** One proposed dish, as the person reviewing it has left it. */
export interface ReviewRow {
  rowId: string
  selected: boolean
  name: string
  description: string
  category: string
  price: string
  /** Blank when neither the file nor the reader said. Never guessed. */
  diet: Diet | ''
  sizes: ReviewOption[]
  addons: ReviewOption[]
  confidence: ScanConfidence | null
  sourceFile: string | null
  /** Why the server refused it last time, until the row is edited. */
  failure: ScanRowFailure | null
}

export type RowProblem = 'name' | 'category' | 'price' | 'sizeName' | 'sizePrice' | 'addon' | 'diet'
export type RowDuplicate = 'menu' | 'import'

const toOption = (option: ScannedOption): ReviewOption => ({
  key: localKey('option'),
  name: option.name,
  price: option.price === null ? '' : String(option.price),
})

function dietOf(row: MenuScanRow): Diet | '' {
  if (row.isVegetarian === null) return ''
  if (!row.isVegetarian) return 'NON_VEG'
  return row.isVegan ? 'VEGAN' : 'VEG'
}

export function toReviewRow(row: MenuScanRow): ReviewRow {
  return {
    rowId: row.rowId ?? localKey('row'),
    selected: true,
    name: row.name,
    description: row.description ?? '',
    category: row.category,
    price: row.price === null ? '' : String(row.price),
    diet: dietOf(row),
    sizes: row.variants.map(toOption),
    addons: row.addons.map(toOption),
    confidence: row.confidence,
    sourceFile: row.sourceFile,
    failure: null,
  }
}

export function blankRow(category: string): ReviewRow {
  return {
    rowId: localKey('row'),
    selected: true,
    name: '',
    description: '',
    category,
    price: '',
    diet: '',
    sizes: [],
    addons: [],
    confidence: null,
    sourceFile: null,
    failure: null,
  }
}

export function rowProblems(row: ReviewRow): RowProblem[] {
  const problems: RowProblem[] = []
  const priced = (value: string) => (parsePrice(value) ?? 0) > 0
  if (!row.name.trim()) problems.push('name')
  if (!row.category.trim()) problems.push('category')
  if (row.sizes.length === 0 && !priced(row.price)) problems.push('price')
  if (row.sizes.some((size) => !size.name.trim())) problems.push('sizeName')
  if (row.sizes.some((size) => !priced(size.price))) problems.push('sizePrice')
  if (row.addons.some((addon) => !addon.name.trim() || parsePrice(addon.price) === null)) {
    problems.push('addon')
  }
  if (!row.diet) problems.push('diet')
  return problems
}

/** Which rows repeat a dish on the menu, or an earlier row of the same import. */
export function findDuplicates(
  rows: ReviewRow[],
  onMenu: ReadonlySet<string>,
): Map<string, RowDuplicate> {
  const found = new Map<string, RowDuplicate>()
  const seen = new Set<string>()
  for (const row of rows) {
    const name = normaliseName(row.name)
    if (!name) continue
    const place = `${normaliseName(row.category)}|${name}`
    if (onMenu.has(name)) found.set(row.rowId, 'menu')
    else if (seen.has(place)) found.set(row.rowId, 'import')
    seen.add(place)
  }
  return found
}

const toScanned = (option: ReviewOption): ScannedOption => ({
  name: option.name.trim(),
  price: parsePrice(option.price),
})

export function toApplyRow(row: ReviewRow): ApplyScanRow {
  return {
    rowId: row.rowId,
    name: row.name.trim(),
    category: row.category.trim(),
    price: row.sizes.length > 0 ? null : parsePrice(row.price),
    description: row.description.trim() || null,
    isVegetarian: row.diet ? row.diet !== 'NON_VEG' : null,
    isVegan: row.diet ? row.diet === 'VEGAN' : null,
    variants: row.sizes.map(toScanned),
    addons: row.addons.map(toScanned),
  }
}
