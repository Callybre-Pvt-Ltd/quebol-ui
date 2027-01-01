import { api } from '@/lib/api/client'
import type {
  ApplyScanRow,
  BulkItemsPayload,
  Category,
  Menu,
  MenuImportJob,
  MenuItem,
  MenuScanApplied,
  MenuScanJob,
  PairingJob,
  Upsells,
} from '@/types/menu'

export interface CreateCategoryPayload {
  name: string
  sortOrder?: number
  isActive?: boolean
}

export interface AddonPayload {
  name: string
  price: number
  isAvailable: boolean
  sortOrder: number
  /** The `key` of a group in the same request. Left out for a stand-alone add-on. */
  groupKey?: string
}

export interface AddonGroupPayload {
  key: string
  name: string
  minSelect: number
  maxSelect: number | null
  sortOrder: number
}

/** Send `addons` and `addonGroups` together: each replaces the dish's whole set. */
export interface MenuItemPayload {
  name: string
  description: string | null
  basePrice: number
  categoryId: string
  isAvailable: boolean
  isVegetarian: boolean
  isVegan: boolean
  spiceLevel: number
  sortOrder: number
  isFeatured: boolean
  prepMinutes: number | null
  ingredients: string | null
  availableFrom: string | null
  availableUntil: string | null
  variants: Array<{
    name: string
    priceDelta: number
    isDefault: boolean
    sortOrder: number
  }>
  addons: AddonPayload[]
  addonGroups: AddonGroupPayload[]
}

/** A dish and the library photo it should show. */
export interface LibraryPhotoChoice {
  itemId: string
  photo: string
}

/** The most dishes one bulk request accepts. */
const BULK_LIMIT = 300

export const menuApi = {
  /** Queues the files to be read. Poll getScanJob, then review and apply the rows. */
  async scanMenu(
    restaurantId: string,
    files: File[],
    options: { onProgress?: (share: number) => void; signal?: AbortSignal } = {},
  ): Promise<MenuScanJob> {
    const body = new FormData()
    files.forEach((file) => body.append('files', file))
    const { data } = await api.post<MenuScanJob>(
      `/restaurants/${restaurantId}/menu/scan`,
      body,
      {
        signal: options.signal,
        onUploadProgress: (event) => options.onProgress?.(event.progress ?? 0),
      },
    )
    return data
  },
  async getScanJob(restaurantId: string, jobId: string): Promise<MenuScanJob> {
    const { data } = await api.get<MenuScanJob>(
      `/restaurants/${restaurantId}/menu/scan/${jobId}`,
    )
    return data
  },
  async cancelScanJob(restaurantId: string, jobId: string): Promise<void> {
    await api.delete(`/restaurants/${restaurantId}/menu/scan/${jobId}`)
  },
  async applyMenuScan(
    restaurantId: string,
    rows: ApplyScanRow[],
    skipDuplicates: boolean,
  ): Promise<MenuScanApplied> {
    const { data } = await api.post<MenuScanApplied>(
      `/restaurants/${restaurantId}/menu/scan/apply`,
      { rows, skipDuplicates },
    )
    return data
  },
  async getUpsells(menuItemId: string): Promise<Upsells> {
    const { data } = await api.get<Upsells>(`/menu-items/${menuItemId}/upsells`)
    return data
  },
  async setUpsells(menuItemId: string, suggestedItemIds: string[]): Promise<Upsells> {
    const { data } = await api.put<Upsells>(`/menu-items/${menuItemId}/upsells`, {
      suggestedItemIds,
    })
    return data
  },
  async getForRestaurant(restaurantId: string): Promise<Menu> {
    const { data } = await api.get<Menu>(`/restaurants/${restaurantId}/menu`)
    return data
  },
  async createCategory(
    restaurantId: string,
    payload: CreateCategoryPayload,
  ): Promise<Category> {
    const { data } = await api.post<Category>(
      `/restaurants/${restaurantId}/categories`,
      payload,
    )
    return data
  },
  async updateCategory(
    categoryId: string,
    payload: Partial<CreateCategoryPayload>,
  ): Promise<Category> {
    const { data } = await api.patch<Category>(`/categories/${categoryId}`, payload)
    return data
  },
  async deleteCategory(restaurantId: string, categoryId: string): Promise<void> {
    await api.delete(`/restaurants/${restaurantId}/categories/${categoryId}`)
  },
  async createItem(
    categoryId: string,
    payload: MenuItemPayload,
  ): Promise<MenuItem> {
    const { data } = await api.post<MenuItem>(
      `/categories/${categoryId}/items`,
      payload,
    )
    return data
  },
  async updateItem(
    menuItemId: string,
    payload: Partial<MenuItemPayload>,
  ): Promise<MenuItem> {
    const { data } = await api.patch<MenuItem>(
      `/menu-items/${menuItemId}`,
      payload,
    )
    return data
  },
  /** Upload a dish photo. The server re-encodes it and points the dish at it. */
  async uploadItemImage(menuItemId: string, file: File): Promise<MenuItem> {
    const body = new FormData()
    body.append('file', file)
    const { data } = await api.post<MenuItem>(`/menu-items/${menuItemId}/image`, body)
    return data
  },
  async removeItemImage(menuItemId: string): Promise<MenuItem> {
    const { data } = await api.delete<MenuItem>(`/menu-items/${menuItemId}/image`)
    return data
  },
  /** Queue background pairing for the whole menu. Returns immediately. */
  async startAutopair(restaurantId: string): Promise<PairingJob> {
    const { data } = await api.post<PairingJob>(`/restaurants/${restaurantId}/menu/autopair`)
    return data
  },
  async getAutopairJob(restaurantId: string, jobId: string): Promise<PairingJob> {
    const { data } = await api.get<PairingJob>(
      `/restaurants/${restaurantId}/menu/autopair/${jobId}`,
    )
    return data
  },
  async deleteItem(restaurantId: string, menuItemId: string): Promise<void> {
    await api.delete(`/restaurants/${restaurantId}/menu-items/${menuItemId}`)
  },
  /** One change across many dishes. Each request is all or nothing. */
  async bulkItems(restaurantId: string, payload: BulkItemsPayload): Promise<number> {
    let updated = 0
    for (let start = 0; start < payload.itemIds.length; start += BULK_LIMIT) {
      const { data } = await api.post<{ updated: number }>(
        `/restaurants/${restaurantId}/menu-items/bulk`,
        { ...payload, itemIds: payload.itemIds.slice(start, start + BULK_LIMIT) },
      )
      updated += data.updated
    }
    return updated
  },
  /** Gives dishes without a photo one from the library. Returns how many got one. */
  async setLibraryPhotos(restaurantId: string, photos: LibraryPhotoChoice[]): Promise<number> {
    let updated = 0
    for (let start = 0; start < photos.length; start += BULK_LIMIT) {
      const { data } = await api.post<{ updated: number }>(
        `/restaurants/${restaurantId}/menu-items/photos`,
        { photos: photos.slice(start, start + BULK_LIMIT) },
      )
      updated += data.updated
    }
    return updated
  },
  async reorderCategories(restaurantId: string, categoryIds: string[]): Promise<Category[]> {
    const { data } = await api.put<Category[]>(
      `/restaurants/${restaurantId}/categories/order`,
      { categoryIds },
    )
    return data
  },
  async reorderItems(restaurantId: string, itemIds: string[]): Promise<void> {
    await api.put(`/restaurants/${restaurantId}/menu-items/order`, { itemIds })
  },
  async downloadImportTemplate(restaurantId: string): Promise<void> {
    const { data } = await api.get<Blob>(
      `/restaurants/${restaurantId}/menu/import-template`,
      { responseType: 'blob' },
    )
    const url = URL.createObjectURL(data)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'quebol-menu-example.xlsx'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
  },
  async importMenu(restaurantId: string, file: File): Promise<MenuImportJob> {
    const form = new FormData()
    form.append('file', file)
    const { data } = await api.post<MenuImportJob>(
      `/restaurants/${restaurantId}/menu/import`,
      form,
    )
    return data
  },
  async getImportJob(restaurantId: string, jobId: string): Promise<MenuImportJob> {
    const { data } = await api.get<MenuImportJob>(
      `/restaurants/${restaurantId}/menu/import/${jobId}`,
    )
    return data
  },
}
