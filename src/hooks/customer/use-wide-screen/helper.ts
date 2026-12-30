import { useSyncExternalStore } from 'react'

import { breakpoints } from '@/styles/theme'

function queryFor(size: keyof typeof breakpoints): MediaQueryList {
  return window.matchMedia(`(min-width: ${breakpoints[size]}px)`)
}

/** Whether there is room for something a phone does not get at all, such as the cart column. */
export function useWideScreen(size: keyof typeof breakpoints): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const media = queryFor(size)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    () => queryFor(size).matches,
  )
}
