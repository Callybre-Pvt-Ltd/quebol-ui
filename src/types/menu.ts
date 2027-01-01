export interface MenuVariant {
  id: string
  name: string
  priceDelta: number
  isDefault: boolean
  sortOrder: number
}

export interface MenuAddon {
  id: string
  name: string
  price: number
  isAvailable: boolean
  sortOrder: number
  /** Null when the add-on stands on its own, outside any choice group. */
  groupId: string | null
}

/** A choice rule over some of a dish's add-ons. `maxSelect` null means no limit. */
export interface MenuAddonGroup {
  id: string
  name: string
  minSelect: number
  maxSelect: number | null
  sortOrder: number
}

export interface MenuItem {
  id: string
  restaurantId: string
  categoryId: string | null
  name: string
  description: string | null
  imageUrl: string | null
  basePrice: number
  isAvailable: boolean
  isVegetarian: boolean
  isVegan: boolean
  spiceLevel: number
  sortOrder: number
  isBestseller?: boolean
  variants: MenuVariant[]
  addons: MenuAddon[]
  addonGroups: MenuAddonGroup[]
  prepMinutes: number | null
  ingredients: string | null
  isFeatured: boolean
  /** Daily window on the venue's clock, "HH:MM". It may cross midnight. */
  availableFrom: string | null
  availableUntil: string | null
  /** Available, and inside its daily window when the server answered. */
  isOrderableNow: boolean
  /** What goes well with it. Only on the guest menu. */
  upsellItemIds?: string[]
  createdAt: string
}

export interface MenuCategoryGroup {
  id: string | null
  name: string
  sortOrder: number
  /** False when staff have hidden the category from guests. */
  isActive?: boolean
  items: MenuItem[]
}

export interface Menu {
  restaurantId: string
  categories: MenuCategoryGroup[]
}

export type MenuImportStatus = 'pending' | 'running' | 'done' | 'failed'

export interface MenuImportJob {
  jobId: string
  status: MenuImportStatus
  created: number
  skipped: number
  error: string | null
}

export interface Category {
  id: string
  restaurantId: string
  name: string
  sortOrder: number
  isActive: boolean
}

export interface UpsellSuggestion {
  menuItemId: string
  name: string
  basePrice: number
  imageUrl: string | null
  isVegetarian: boolean
}

export interface Upsells {
  menuItemId: string
  suggestions: UpsellSuggestion[]
}

export type ScanConfidence = 'HIGH' | 'MEDIUM' | 'LOW'

export interface ScannedOption {
  name: string
  /** Full price of the size or extra. Null when it could not be read. */
  price: number | null
}

export interface MenuScanRow {
  rowId: string | null
  name: string
  category: string
  /** Base price, the half plate when the menu printed two portion prices. */
  price: number | null
  halfPrice: number | null
  fullPrice: number | null
  description: string | null
  isVegetarian: boolean | null
  isVegan: boolean | null
  variants: ScannedOption[]
  addons: ScannedOption[]
  confidence: ScanConfidence
  sourceFile: string | null
  duplicateOfId: string | null
}

export interface MenuScanResult {
  rows: MenuScanRow[]
  imageQuality: 'GOOD' | 'POOR'
  notes: string | null
  lowConfidenceCount: number
  truncated: boolean
}

export type MenuScanJobStatus = 'pending' | 'running' | 'done' | 'failed'

export interface MenuScanFailedFile {
  name: string
  error: string
  errorCode: string
}

/** A scan only ever proposes rows. Nothing reaches the menu until they are applied. */
export interface MenuScanJob {
  jobId: string
  status: MenuScanJobStatus
  error: string | null
  errorCode: string | null
  filesTotal: number
  filesDone: number
  /** Files that could not be read while others in the same upload could. */
  failedFiles: MenuScanFailedFile[]
  result: MenuScanResult | null
}

export interface ApplyScanRow {
  rowId: string
  name: string
  category: string
  price: number | null
  description: string | null
  isVegetarian: boolean | null
  isVegan: boolean | null
  variants: ScannedOption[]
  addons: ScannedOption[]
}

export type ScanRowFailure =
  | 'NAME_REQUIRED'
  | 'PRICE_REQUIRED'
  | 'OPTION_PRICE_REQUIRED'
  | 'INVALID_ROW'
  | 'SAVE_FAILED'

export interface MenuScanApplied {
  created: number
  skipped: number
  failed: Array<{ rowId: string | null; name: string | null; reason: ScanRowFailure }>
}

export type BulkItemAction =
  | 'SET_AVAILABLE'
  | 'SET_UNAVAILABLE'
  | 'SET_FEATURED'
  | 'UNSET_FEATURED'
  | 'MOVE_CATEGORY'
  | 'ADJUST_PRICE'
  | 'DELETE'

export type PriceMode = 'PERCENT' | 'AMOUNT'

export interface BulkItemsPayload {
  itemIds: string[]
  action: BulkItemAction
  categoryId?: string
  priceMode?: PriceMode
  /** Signed: 10 raises, -10 lowers. */
  priceValue?: number
}

export interface PairingJob {
  jobId: string
  status: 'pending' | 'running' | 'done' | 'error'
  paired: number
  /** The AI did not answer, so common combinations filled the gaps. */
  aiFailed: boolean
  error: string | null
}
