import { Component, Fragment } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/global/button'

import { logBoundaryError } from './helper'
import type { BoundaryFallbackProps } from './helper'
import { Body, Title, Wrap } from './styled'

export interface ErrorBoundaryProps {
  children: ReactNode
  /** Names the failing region in logs, e.g. "dashboard.orders". */
  area?: string
  /** `inline` is the compact padding for a widget inside a page. */
  variant?: 'page' | 'inline'
  /** Replaces the default card entirely, for places that need their own shape. */
  fallback?: (props: BoundaryFallbackProps) => ReactNode
}

interface State {
  failed: boolean
  attempt: number
}

function DefaultFallback({ onRetry, inline }: BoundaryFallbackProps & { inline: boolean }) {
  const { t } = useTranslation('common')
  return (
    <Wrap $inline={inline} role="alert">
      <Title>{t('boundary.title')}</Title>
      <Body>{t('boundary.body')}</Body>
      <Button size="sm" variant="secondary" onClick={onRetry}>
        {t('boundary.retry')}
      </Button>
    </Wrap>
  )
}

/**
 * Keeps one broken component from taking the page with it.
 *
 * React unmounts the whole tree on an uncaught render error, so without a
 * boundary a single bad field in one order card turns the entire dashboard into
 * a white screen. Wrapping each independent region means the failure stays the
 * size of the thing that failed: the menu can break while orders keep working.
 *
 * A class because `getDerivedStateFromError` has no hook equivalent. The copy
 * lives in a function component below so it can be translated, which a class
 * cannot do.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
  state: State = { failed: false, attempt: 0 }

  static getDerivedStateFromError(): Partial<State> {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logBoundaryError(this.props.area, error, info)
  }

  private retry = () => {
    this.setState((prev) => ({ failed: false, attempt: prev.attempt + 1 }))
  }

  render() {
    const { children, fallback, variant = 'page', area } = this.props
    if (this.state.failed) {
      if (fallback) return fallback({ onRetry: this.retry, area })
      return <DefaultFallback onRetry={this.retry} area={area} inline={variant === 'inline'} />
    }
    // The attempt key throws the broken subtree away on retry, so it remounts
    // clean instead of re-rendering straight back into the same exception.
    return <Fragment key={this.state.attempt}>{children}</Fragment>
  }
}
