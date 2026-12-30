import { lazy } from 'react'
import type { ComponentType, LazyExoticComponent } from 'react'

const RELOADED_KEY = 'aahaar.chunkReload'

export type PreloadableComponent = LazyExoticComponent<ComponentType> & {
  preload: () => Promise<void>
}

/**
 * Loads one screen's code the first time it is opened — or earlier via `.preload()`.
 *
 * After a deploy, a tab left open asks for a file that no longer exists. One
 * reload fetches the new build; the flag stops that turning into a loop when
 * the real problem is the network.
 */
export function lazyPage<K extends string>(
  load: () => Promise<Record<K, ComponentType>>,
  name: K,
): PreloadableComponent {
  let pending: Promise<Record<K, ComponentType>> | null = null
  const loadOnce = () => {
    if (!pending) {
      pending = load().catch((error) => {
        pending = null
        throw error
      })
    }
    return pending
  }

  const Component = lazy(async () => {
    try {
      const module = await loadOnce()
      sessionStorage.removeItem(RELOADED_KEY)
      return { default: module[name] }
    } catch (error) {
      if (navigator.onLine && !sessionStorage.getItem(RELOADED_KEY)) {
        sessionStorage.setItem(RELOADED_KEY, '1')
        window.location.reload()
        return new Promise<never>(() => undefined)
      }
      throw error
    }
  }) as PreloadableComponent

  Component.preload = async () => {
    try {
      await loadOnce()
    } catch {
      // Prefetch failures are silent; navigation retries and handles recovery.
    }
  }

  return Component
}
