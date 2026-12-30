import styled from 'styled-components'

import { focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Row = styled.nav`
  ${hideScrollbar};
  display: flex;
  gap: ${spacing.sm};
  min-width: 0;
  overflow-x: auto;
`

export const Chip = styled.button<{ $active: boolean }>`
  ${focusRing};
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding: 0 ${spacing.lg};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${({ $active }) => ($active ? palette.white : palette.inkSoft)};
  background: ${({ $active }) => ($active ? palette.ink : palette.white)};
  border: 1px solid ${({ $active }) => ($active ? palette.ink : palette.line)};
  border-radius: ${radii.full};

  span {
    font-weight: ${fontWeights.regular};
    opacity: 0.7;
  }
`
