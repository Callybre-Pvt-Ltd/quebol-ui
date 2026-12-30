import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

const side = { sm: '38px', md: '46px' } as const

export const Wrap = styled.div<{ $size: 'sm' | 'md' }>`
  display: inline-flex;
  align-items: stretch;
  flex-shrink: 0;
  height: ${({ $size }) => side[$size]};
  background: ${palette.white};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.md};
`

export const QtyButton = styled.button<{ $size: 'sm' | 'md' }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${({ $size }) => side[$size]};
  color: ${palette.ink};
  background: transparent;
  border-radius: ${radii.md};
  transition: background ${transitions.fast};
  touch-action: manipulation;
  ${focusRing};

  @media (hover: hover) {
    &:hover {
      background: ${brandVar.surfaceTint};
    }
  }

  &:active {
    background: ${brandVar.surfaceTint};
  }

  svg {
    width: 16px;
    height: 16px;
  }
`

export const Value = styled.span<{ $size: 'sm' | 'md' }>`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  font-size: ${({ $size }) => ($size === 'sm' ? fontSizes.bodySm : fontSizes.body)};
  font-weight: ${fontWeights.semibold};
  font-variant-numeric: tabular-nums;
`
