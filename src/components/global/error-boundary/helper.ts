import type { ErrorInfo } from 'react'

export interface BoundaryFallbackProps {
  /** Remounts the subtree. */
  onRetry: () => void
  /** Which region failed, for the copy — never the exception text. */
  area?: string
}

/**
 * Everything a developer needs to find this crash, and nothing a guest sees.
 *
 * Kept out of the component so the boundary itself stays a thin shell, and so
 * the shape of what gets logged is one decision in one place.
 */
export function logBoundaryError(area: string | undefined, error: Error, info: ErrorInfo): void {
  console.error(`[QUEBOL] ${area ?? 'ui'} crashed`, {
    area: area ?? 'ui',
    message: error.message,
    stack: error.stack,
    componentStack: info.componentStack,
    at: new Date().toISOString(),
    path: typeof window === 'undefined' ? '' : window.location.pathname,
  })
}
