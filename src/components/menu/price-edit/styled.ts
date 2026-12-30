import styled, { css } from 'styled-components'

import { controlSurface, focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

const box = css`
  height: 32px;
  padding: 0 ${spacing.sm};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  font-variant-numeric: tabular-nums;
`

export const Trigger = styled.button`
  ${focusRing};
  ${box};
  max-width: 100%;
  color: ${palette.ink};
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: ${radii.sm};

  @media (hover: hover) {
    &:hover {
      background: ${palette.white};
      border-color: ${palette.lineStrong};
    }
  }
`

export const Input = styled.input`
  ${controlSurface};
  ${box};
  width: 96px;
  font-size: ${fontSizes.input};
  text-align: right;
  border-radius: ${radii.sm};
  outline: none;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.bodySm};
  }

  &:focus {
    border-color: ${brandVar.primary};
    box-shadow: ${shadows.focusRing};
  }
`
