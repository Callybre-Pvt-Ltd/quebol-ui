import { useLayoutEffect } from 'react'

/** Turns on the softer guest colours, on `:root` so sheets and menus get them too. */
export function useGuestSurface() {
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.surface = 'guest'
    return () => {
      delete root.dataset.surface
    }
  }, [])
}
