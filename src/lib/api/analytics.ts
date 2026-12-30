import { api } from '@/lib/api/client'
import type { AnalyticsSummary, DishPerformance } from '@/types/analytics'
import type { VenueActivity, VenueOverview } from '@/types/overview'

export const analyticsApi = {
  async overview(restaurantId: string, rangeDays: number): Promise<VenueOverview> {
    const { data } = await api.get<VenueOverview>(
      `/restaurants/${restaurantId}/analytics/overview`,
      { params: { rangeDays } },
    )
    return data
  },
  async exportCsv(restaurantId: string, kind: 'orders' | 'items', rangeDays: number): Promise<Blob> {
    const { data } = await api.get<Blob>(`/restaurants/${restaurantId}/analytics/export`, {
      params: { kind, rangeDays },
      responseType: 'blob',
    })
    return data
  },
  async activity(restaurantId: string, limit = 20): Promise<VenueActivity[]> {
    const { data } = await api.get<VenueActivity[]>(`/restaurants/${restaurantId}/activity`, {
      params: { limit },
    })
    return data
  },
  async summary(restaurantId: string, rangeDays: number): Promise<AnalyticsSummary> {
    const { data } = await api.get<AnalyticsSummary>(
      `/restaurants/${restaurantId}/analytics/summary`,
      { params: { rangeDays } },
    )
    return data
  },
  async dishes(restaurantId: string, rangeDays: number): Promise<DishPerformance> {
    const { data } = await api.get<DishPerformance>(
      `/restaurants/${restaurantId}/analytics/dishes`,
      { params: { rangeDays } },
    )
    return data
  },
}
