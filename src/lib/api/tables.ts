import { api } from '@/lib/api/client'
import type { FloorTable } from '@/types/table'

export const tablesApi = {
  async list(restaurantId: string): Promise<FloorTable[]> {
    const { data } = await api.get<FloorTable[]>(`/restaurants/${restaurantId}/tables`)
    return data
  },
  /** Ends the guest's session so the next party can check in. Refused while a ticket is open. */
  async release(restaurantId: string, tableId: string): Promise<void> {
    await api.post(`/restaurants/${restaurantId}/tables/${tableId}/release`)
  },
}
