import styled from 'styled-components'

import { focusRing, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Wrap = styled.div`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Hint = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Chips = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    min-width: 0;
    max-width: 100%;
  }
`

export const Chip = styled.button`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 34px;
  padding: 0 ${spacing.sm} 0 ${spacing.md};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  background: ${palette.canvas};
  border-radius: ${radii.full};

  span {
    ${truncate};
  }

  svg {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
    color: ${palette.inkSoft};
  }

  @media (hover: hover) {
    &:hover {
      background: ${palette.canvasAlt};
    }
  }
`
