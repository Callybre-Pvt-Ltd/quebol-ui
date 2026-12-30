import { api } from '@/lib/api/client'
import type { PlatformStatus, SupportSession } from '@/types/platform'

export const platformApi = {
  async status(): Promise<PlatformStatus> {
    const { data } = await api.get<PlatformStatus>('/public/platform')
    return data
  },
  async supportSession(): Promise<SupportSession | null> {
    const { data } = await api.get<SupportSession | null>('/admin/support-session')
    return data
  },
  async startSupport(
    restaurantId: string,
    payload: { reason: string; minutes: number },
  ): Promise<SupportSession> {
    const { data } = await api.post<SupportSession>(
      `/admin/restaurants/${restaurantId}/support-session`,
      payload,
    )
    return data
  },
  async endSupport(): Promise<void> {
    await api.delete('/admin/support-session')
  },
}
