import styled from 'styled-components'

import { popIn } from '@/styles/mixins'
import { palette, radii, shadows, spacing } from '@/styles/theme'

export const Root = styled.div`
  position: relative;
  min-width: 0;
`

export const Panel = styled.div<{
  $align: 'start' | 'end'
  $drop: 'down' | 'up'
  $width: string
}>`
  position: fixed;
  top: ${({ $drop }) => ($drop === 'down' ? '60px' : 'auto')};
  right: ${spacing.md};
  bottom: ${({ $drop }) => ($drop === 'up' ? '72px' : 'auto')};
  left: ${spacing.md};
  z-index: ${({ theme }) => theme.zIndex.popover};
  max-height: min(560px, 76dvh);
  overflow-y: auto;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
  box-shadow: ${shadows.lg};
  animation: ${popIn} 140ms ease-out;

  ${({ theme }) => theme.media.md} {
    position: absolute;
    top: ${({ $drop }) => ($drop === 'down' ? 'calc(100% + 6px)' : 'auto')};
    right: ${({ $align }) => ($align === 'end' ? '0' : 'auto')};
    bottom: ${({ $drop }) => ($drop === 'up' ? 'calc(100% + 6px)' : 'auto')};
    left: ${({ $align }) => ($align === 'start' ? '0' : 'auto')};
    width: ${({ $width }) => $width};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`
