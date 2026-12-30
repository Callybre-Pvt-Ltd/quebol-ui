import { Search } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'

import type { ShellNavGroup } from '@/components/dashboard/app-shell/helper'

import { useCommandPalette } from './helper'
import type { PaletteSource } from './helper'
import { Backdrop, Empty, Field, Hint, Input, Label, List, Option, Overlay, Panel } from './styled'

export function CommandPalette({
  open,
  onClose,
  groups,
  source,
}: {
  open: boolean
  onClose: () => void
  groups: ShellNavGroup[]
  source: PaletteSource
}) {
  const { t } = useTranslation('shell')
  const { panelRef, ...palette } = useCommandPalette(open, onClose, groups, source)
  if (!open) return null

  return createPortal(
    <Overlay>
      <Backdrop aria-hidden onClick={palette.close} />
      <Panel ref={panelRef} role="dialog" aria-modal="true" aria-label={t('search')} tabIndex={-1}>
        <Field>
          <Search aria-hidden />
          <Input
            data-autofocus
            role="combobox"
            aria-expanded
            aria-controls="palette-results"
            aria-activedescendant={palette.items[palette.at] ? `palette-${palette.at}` : undefined}
            aria-label={source.placeholder}
            placeholder={source.placeholder}
            value={palette.text}
            onChange={(event) => palette.onText(event.target.value)}
            onKeyDown={palette.onKeyDown}
          />
        </Field>
        <List id="palette-results" role="listbox" aria-label={t('search')} aria-busy={source.loading}>
          {palette.items.map((item, index) => {
            const Icon = item.icon
            return (
              <Option
                key={item.id}
                id={`palette-${index}`}
                role="option"
                aria-selected={index === palette.at}
                $active={index === palette.at}
                onMouseMove={() => palette.setCursor(index)}
                onClick={() => palette.pick(item)}
              >
                <Icon aria-hidden />
                <Label>{item.label}</Label>
                {item.hint && <Hint>{item.hint}</Hint>}
              </Option>
            )
          })}
          {palette.items.length === 0 && (
            <Empty>{source.loading ? t('searching') : t('noResults', { text: palette.text })}</Empty>
          )}
        </List>
      </Panel>
    </Overlay>,
    document.body,
  )
}
