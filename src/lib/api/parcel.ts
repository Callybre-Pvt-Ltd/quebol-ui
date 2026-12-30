import { api } from '@/lib/api/client'
import type { CreateOrderItemPayload } from '@/types/order'
import type { ParcelSettings, PickupOptions } from '@/types/parcel'
import type { QrCode } from '@/types/qr'

export const parcelApi = {
  async settings(restaurantId: string): Promise<ParcelSettings> {
    const { data } = await api.get<ParcelSettings>(`/restaurants/${restaurantId}/parcel-settings`)
    return data
  },
  async update(restaurantId: string, patch: Partial<ParcelSettings>): Promise<ParcelSettings> {
    const { data } = await api.patch<ParcelSettings>(
      `/restaurants/${restaurantId}/parcel-settings`,
      patch,
    )
    return data
  },
  async qr(restaurantId: string): Promise<QrCode> {
    const { data } = await api.get<QrCode>(`/restaurants/${restaurantId}/qr/parcel`)
    return data
  },
  async pickupOptions(slug: string, items: CreateOrderItemPayload[]): Promise<PickupOptions> {
    const { data } = await api.post<PickupOptions>(`/public/restaurants/${slug}/pickup-options`, {
      items,
    })
    return data
  },
}
