import styled from 'styled-components'

import { fontSizes, palette, radii, shadows, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Label = styled.label<{ $disabled: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  min-height: 32px;
  font-size: ${fontSizes.bodySm};
  cursor: ${({ $disabled }) => ($disabled ? 'not-allowed' : 'pointer')};
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
`

export const Box = styled.span<{ $on: boolean }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  color: ${brandVar.onPrimary};
  background: ${({ $on }) => ($on ? brandVar.primary : palette.white)};
  border: 1px solid ${({ $on }) => ($on ? brandVar.primary : palette.inkMuted)};
  border-radius: ${radii.xs};

  svg {
    width: 13px;
    height: 13px;
    stroke-width: 3;
  }
`

export const Input = styled.input`
  position: absolute;
  width: 18px;
  height: 18px;
  margin: 0;
  opacity: 0;
  cursor: inherit;

  &:focus-visible + ${Box} {
    box-shadow: ${shadows.focusRing};
  }
`
