import { api } from '@/lib/api/client'
import type { Subscription } from '@/types/subscription'

export const subscriptionsApi = {
  async get(restaurantId: string): Promise<Subscription> {
    const { data } = await api.get<Subscription>(
      `/restaurants/${restaurantId}/subscription`,
    )
    return data
  },
}
