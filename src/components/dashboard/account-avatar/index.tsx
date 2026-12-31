import { Avatar } from '@/components/global/avatar'
import { isClerkEnabled } from '@/lib/auth/clerk'

import { useClerkPhoto } from './helper'

function ClerkAvatar({ name }: { name: string }) {
  return <Avatar name={name} src={useClerkPhoto()} />
}

/** The signed-in person's own photo, or their initials when they have none. */
export function AccountAvatar({ name }: { name: string }) {
  return isClerkEnabled() ? <ClerkAvatar name={name} /> : <Avatar name={name} />
}
