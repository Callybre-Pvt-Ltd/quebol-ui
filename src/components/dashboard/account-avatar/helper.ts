import { useUser } from '@clerk/react'

/** Clerk invents a coloured placeholder for people without a photo, so skip that one. */
export function useClerkPhoto(): string | undefined {
  const { user } = useUser()
  return user?.hasImage ? user.imageUrl : undefined
}
