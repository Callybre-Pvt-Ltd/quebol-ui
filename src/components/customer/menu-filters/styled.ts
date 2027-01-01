import styled from 'styled-components'

import { focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Row = styled.div`
  display: flex;
  flex-wrap: nowrap;
  gap: ${spacing.sm};
  min-width: 0;
  overflow-x: auto;
  ${hideScrollbar};
`

export const Chip = styled.button<{ $active: boolean }>`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 36px;
  padding: 0 ${spacing.md};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${({ $active }) => ($active ? palette.ink : palette.inkSoft)};
  background: ${({ $active }) => ($active ? brandVar.surfaceTint : 'transparent')};
  border: 1px solid ${({ $active }) => ($active ? brandVar.border : palette.lineStrong)};
  border-radius: ${radii.sm};
  transition:
    background ${transitions.fast},
    border-color ${transitions.fast},
    color ${transitions.fast};
  touch-action: manipulation;
  ${focusRing};

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
      border-color: ${palette.inkMuted};
    }
  }
`
