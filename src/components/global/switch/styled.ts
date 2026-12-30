import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, transitions } from '@/styles/theme'

export const Row = styled.div<{ $compact: boolean }>`
  display: ${({ $compact }) => ($compact ? 'inline-flex' : 'flex')};
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Copy = styled.label`
  display: grid;
  gap: 2px;
  min-width: 0;
  cursor: pointer;
`

export const Label = styled.span`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
`

export const Hint = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Track = styled.button<{ $on: boolean }>`
  ${focusRing};
  position: relative;
  flex-shrink: 0;
  width: 40px;
  height: 24px;
  background: ${({ $on }) => ($on ? palette.chutney : palette.lineStrong)};
  border-radius: ${radii.full};
  transition: background ${transitions.fast};

  &::before {
    content: '';
    position: absolute;
    inset: -10px -4px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

export const Thumb = styled.span<{ $on: boolean }>`
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  background: ${palette.white};
  border-radius: 50%;
  box-shadow: ${shadows.sm};
  transform: translateX(${({ $on }) => ($on ? '16px' : '0')});
  transition: transform ${transitions.fast};
`
