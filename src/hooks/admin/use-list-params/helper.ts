import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const SEARCH_DELAY_MS = 300

/**
 * A list's filters, kept in the address so going back from a record returns to
 * the same page of the same results.
 */
export function useListParams() {
  const [params, setParams] = useSearchParams()
  const [text, setText] = useState(() => params.get('search') ?? '')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  // Read from the address itself: the typed search lands later than the filter
  // that may have changed in between, and must not undo it.
  const write = (patch: Record<string, string>) => {
    const next = new URLSearchParams(window.location.search)
    if (!('page' in patch)) next.delete('page')
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setParams(next, { replace: true })
  }

  return {
    page: Math.max(1, Number.parseInt(params.get('page') ?? '1', 10) || 1),
    setPage: (page: number) => write({ page: page > 1 ? String(page) : '' }),
    search: text,
    /** What the request should use: it follows the typing after a short pause. */
    settledSearch: params.get('search') ?? '',
    setSearch: (value: string) => {
      setText(value)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => write({ search: value.trim() }), SEARCH_DELAY_MS)
    },
    get: (key: string) => params.get(key) ?? '',
    set: (key: string, value: string) => write({ [key]: value }),
    clear: () => {
      window.clearTimeout(timer.current)
      setText('')
      setParams({}, { replace: true })
    },
  }
}

/** The value when it is one of the allowed ones. An address can say anything. */
export function oneOf<T extends string>(value: string, allowed: ReadonlyArray<T>): T | undefined {
  return allowed.find((item) => item === value)
}
