import type { SyntheticEvent } from 'react'

/** Drop a picture that fails to load, so guests see the plain card instead of a broken icon. */
export function hideBrokenImage(event: SyntheticEvent<HTMLImageElement>): void {
  event.currentTarget.hidden = true
}
