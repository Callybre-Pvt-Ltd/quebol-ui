import { api } from '@/lib/api/client'
import type { CreateSupportRequest, SupportRequest } from '@/types/support'

export const supportApi = {
  async list(restaurantId: string): Promise<SupportRequest[]> {
    const { data } = await api.get<SupportRequest[]>(
      `/restaurants/${restaurantId}/support-requests`,
    )
    return data
  },
  async create(restaurantId: string, payload: CreateSupportRequest): Promise<SupportRequest> {
    const { data } = await api.post<SupportRequest>(
      `/restaurants/${restaurantId}/support-requests`,
      payload,
    )
    return data
  },
}
