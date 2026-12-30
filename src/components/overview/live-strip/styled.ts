import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { focusRing, neoSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing, transitions } from '@/styles/theme'

export const Strip = styled.section`
  ${neoSurface()};
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  overflow: hidden;
  background: ${palette.line};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.xl} {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
`

export const Cell = styled(Link)`
  ${focusRing};
  display: grid;
  gap: 2px;
  min-width: 0;
  padding: ${spacing.lg};
  background: ${palette.white};
  transition: background ${transitions.fast};

  &:focus-visible {
    outline-offset: -3px;
  }

  @media (hover: hover) {
    &:hover {
      background: ${palette.cream};
    }
  }
`

export const Label = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Value = styled.span<{ $alert: boolean }>`
  font-size: ${fontSizes.metric};
  font-weight: ${fontWeights.semibold};
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.015em;
  color: ${({ $alert }) => ($alert ? palette.raspberry : palette.ink)};
`
