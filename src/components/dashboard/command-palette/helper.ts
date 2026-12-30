import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { useDialogLayer } from '@/hooks/global/use-dialog-layer/helper'
import type { ShellNavGroup } from '@/components/dashboard/app-shell/helper'

export interface PaletteResult {
  id: string
  label: string
  hint?: string
  icon: LucideIcon
  run: () => void
}

/** What a shell adds on top of its own pages: a live lookup, and things to do. */
export interface PaletteSource {
  placeholder: string
  onSearch: (text: string) => void
  results: PaletteResult[]
  loading: boolean
}

export function useCommandPalette(
  open: boolean,
  onClose: () => void,
  groups: ShellNavGroup[],
  source: PaletteSource,
) {
  const navigate = useNavigate()
  const panelRef = useRef<HTMLDivElement>(null)
  const [text, setText] = useState('')
  const [cursor, setCursor] = useState(0)
  useDialogLayer(open, onClose, panelRef)

  const { onSearch } = source
  useEffect(() => {
    const timer = window.setTimeout(() => onSearch(open ? text.trim() : ''), 200)
    return () => window.clearTimeout(timer)
  }, [text, open, onSearch])

  const items = useMemo<PaletteResult[]>(() => {
    const needle = text.trim().toLowerCase()
    const pages = groups
      .flatMap((group) => group.items.map((item) => ({ item, group })))
      .filter(({ item }) => item.label.toLowerCase().includes(needle))
      .map(({ item, group }) => ({
        id: `page:${item.to}`,
        label: item.label,
        hint: group.label ?? undefined,
        icon: item.icon,
        run: () => navigate(item.to),
      }))
    return needle ? [...source.results, ...pages] : [...pages, ...source.results]
  }, [groups, navigate, source.results, text])

  const close = () => {
    setText('')
    setCursor(0)
    onClose()
  }

  const pick = (item: PaletteResult | undefined) => {
    if (!item) return
    close()
    item.run()
  }

  const at = Math.min(cursor, Math.max(items.length - 1, 0))

  return {
    panelRef,
    text,
    items,
    at,
    close,
    pick,
    setCursor,
    onText: (value: string) => {
      setText(value)
      setCursor(0)
    },
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setCursor(Math.min(at + 1, items.length - 1))
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setCursor(Math.max(at - 1, 0))
      } else if (event.key === 'Enter') {
        event.preventDefault()
        pick(items[at])
      }
    },
  }
}
