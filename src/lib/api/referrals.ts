import { api } from '@/lib/api/client'
import type { ReferralSummary } from '@/types/referral'

export const referralsApi = {
  async get(restaurantId: string): Promise<ReferralSummary> {
    const { data } = await api.get<ReferralSummary>(`/restaurants/${restaurantId}/referrals`)
    return data
  },
}
