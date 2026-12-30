import { useCallback, useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'

import { authApi } from '@/lib/api/auth'
import { restaurantsApi } from '@/lib/api/restaurants'
import { queryKeys } from '@/lib/query/keys'
import { pendingDestination } from '@/lib/auth/post-login'
import { pendingInvite } from '@/lib/auth/pending-invite'
import { staffSignOut } from '@/lib/auth/staff-sign-out'
import { restaurantStore } from '@/lib/dashboard/restaurant-store'
import { errorMessage } from '@/utils/error-message'

/**
 * Drives the invitation screen.
 *
 * The preview is fetched before anybody signs in, because a link that demands a
 * login before saying what it is for is a link people do not click. Once signed
 * in, the same call reports whether the signed-in address is the invited one.
 */
export function useInvitePage() {
  const { token = '' } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [switching, setSwitching] = useState(false)

  // Park the token the moment the link is opened, not only when Sign in is
  // tapped. Somebody who wanders off to create an account by another route — the
  // Google button, a verification mail in a fresh tab — still comes back here.
  useEffect(() => {
    if (token) pendingInvite.park(token)
  }, [token])

  const preview = useQuery({
    queryKey: queryKeys.invitePreview(token),
    queryFn: () => authApi.previewInvite(token),
    enabled: Boolean(token),
    retry: false,
  })

  const accept = useMutation({
    mutationFn: () => authApi.acceptInvite(token),
    onSuccess: async (result) => {
      // The venue list and the signed-in user both changed: one gained a venue,
      // the other may have gained a role.
      await queryClient.invalidateQueries({ queryKey: queryKeys.restaurants })
      await queryClient.invalidateQueries({ queryKey: queryKeys.me })
      const venues = await queryClient.fetchQuery({
        queryKey: queryKeys.restaurants,
        queryFn: () => restaurantsApi.list(),
      })
      // Land on the venue they just joined, not whichever one was selected
      // before — and match on the venue id, since one tenant can own several and
      // the tenant alone would pick an arbitrary sibling.
      const joined =
        venues.find((venue) => venue.id === result.restaurantId) ??
        venues.find((venue) => venue.tenantId === result.tenantId)
      if (joined) restaurantStore.set(joined.id)
      // Done with it: leaving it parked would redirect the next sign-in here.
      pendingInvite.clear()
    },
  })

  const signIn = useCallback(() => {
    // Park where to come back to, so accepting stays one tap rather than a
    // second trip to the mailbox. Survives Clerk's hosted pages.
    pendingDestination.set(`/invite/${token}`)
    navigate('/dashboard/login')
  }, [navigate, token])

  // The login screen sends anyone already signed in straight back here, so the
  // wrong account has to be signed out first or this button goes nowhere.
  const switchAccount = useCallback(() => {
    setSwitching(true)
    void staffSignOut().finally(signIn)
  }, [signIn])

  return {
    preview: accept.data ? null : (preview.data ?? null),
    loading: preview.isLoading,
    loadError: preview.isError ? errorMessage(preview.error) : '',
    signIn,
    switchAccount,
    switching,
    accept: () => accept.mutate(),
    accepting: accept.isPending,
    accepted: accept.data ?? null,
    acceptError: accept.isError ? errorMessage(accept.error) : '',
    goDashboard: () => navigate('/dashboard'),
    /** Walking away from a broken or unwanted invite must not follow them around. */
    dismiss: () => {
      pendingInvite.clear()
      navigate('/dashboard')
    },
  }
}
