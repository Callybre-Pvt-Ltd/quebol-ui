import type { ReactNode } from 'react'

import { usePopover } from './helper'
import { Panel, Root } from './styled'

export interface PopoverProps {
  label: string
  /** Must render one button and pass these on to it. */
  trigger: (props: {
    onClick: () => void
    'aria-expanded': boolean
    'aria-haspopup': 'dialog'
  }) => ReactNode
  children: (close: () => void) => ReactNode
  align?: 'start' | 'end'
  drop?: 'down' | 'up'
  width?: string
}

export function Popover({
  label,
  trigger,
  children,
  align = 'end',
  drop = 'down',
  width = '320px',
}: PopoverProps) {
  const { rootRef, open, close, toggle } = usePopover()
  return (
    <Root ref={rootRef}>
      {trigger({ onClick: toggle, 'aria-expanded': open, 'aria-haspopup': 'dialog' })}
      {open && (
        <Panel role="dialog" aria-label={label} $align={align} $drop={drop} $width={width}>
          {children(close)}
        </Panel>
      )}
    </Root>
  )
}
