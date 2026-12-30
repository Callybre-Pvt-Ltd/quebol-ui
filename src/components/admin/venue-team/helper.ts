import { useQuery } from '@tanstack/react-query'

import { adminApi } from '@/lib/api/admin'
import { queryKeys } from '@/lib/query/keys'
import type { AdminVenueDetail } from '@/types/admin'

/** The people with access here. When they joined is only kept with the venue's history. */
export function useVenueTeam({ venue, members }: AdminVenueDetail) {
  const history = useQuery({
    queryKey: queryKeys.adminVenueHistory(venue.id),
    queryFn: () => adminApi.venueHistory(venue.id),
  })
  const joined = new Map(history.data?.team.map((member) => [member.id, member.joinedAt]))
  return members.map((member) => ({ ...member, joinedAt: joined.get(member.userId) ?? null }))
}
