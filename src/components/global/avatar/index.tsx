import { initials } from './helper'
import { Circle } from './styled'

export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  return (
    <Circle $size={size} aria-hidden>
      {initials(name)}
    </Circle>
  )
}
