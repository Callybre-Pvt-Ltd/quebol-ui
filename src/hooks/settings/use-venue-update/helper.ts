import { useCallback } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

import { restaurantsApi } from '@/lib/api/restaurants'
import { invalidatePublicVenue } from '@/lib/query/invalidate-public'
import { queryKeys } from '@/lib/query/keys'
import type { Restaurant } from '@/types/restaurant'

/** Puts a saved venue everywhere it is shown, keeping the role the list already knows. */
export function useVenueSync() {
  const queryClient = useQueryClient()
  return useCallback(
    (updated: Restaurant) => {
      const merge = (current: Restaurant): Restaurant => ({
        ...current,
        ...updated,
        viewerRole: updated.viewerRole ?? current.viewerRole,
      })
      queryClient.setQueryData<Restaurant>(queryKeys.restaurant(updated.id), (current) =>
        current ? merge(current) : updated,
      )
      queryClient.setQueryData<Restaurant[]>(queryKeys.restaurants, (current) =>
        current?.map((row) => (row.id === updated.id ? merge(row) : row)),
      )
      void queryClient.invalidateQueries({ queryKey: queryKeys.publishReadiness(updated.id) })
      invalidatePublicVenue(queryClient, updated.slug)
    },
    [queryClient],
  )
}

export function useVenueUpdate(restaurantId: string) {
  const sync = useVenueSync()
  return useMutation({
    mutationFn: (patch: Partial<Restaurant>) => restaurantsApi.update(restaurantId, patch),
    onSuccess: sync,
  })
}
