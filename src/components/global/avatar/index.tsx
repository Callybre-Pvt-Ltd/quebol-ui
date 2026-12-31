import { initials } from './helper'
import { Circle, Photo } from './styled'

export interface AvatarProps {
  name: string
  size?: number
  /** Sits over the initials, so they show while it loads and if it fails. */
  src?: string
}

export function Avatar({ name, size = 32, src }: AvatarProps) {
  return (
    <Circle $size={size} aria-hidden>
      {initials(name)}
      {src && <Photo src={src} alt="" />}
    </Circle>
  )
}
