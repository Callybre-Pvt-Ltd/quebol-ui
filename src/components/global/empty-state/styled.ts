import styled, { css } from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Wrap = styled.div<{ $bare: boolean; $tall: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${spacing.xs};
  min-width: 0;
  padding: ${spacing['4xl']} ${spacing.xl};
  min-height: ${({ $tall }) => ($tall ? 'clamp(340px, 52vh, 520px)' : 'auto')};
  text-align: center;

  ${({ $bare }) =>
    !$bare &&
    css`
      background: ${palette.white};
      border: 1px dashed ${palette.lineStrong};
      border-radius: ${radii.lg};
    `}
`

export const IconFrame = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-bottom: ${spacing.sm};
  color: ${brandVar.accentText};
  background: ${brandVar.surfaceTint};
  border-radius: ${radii.md};

  svg {
    width: 20px;
    height: 20px;
    stroke-width: 1.75;
  }
`

export const Title = styled.h3`
  font-size: ${fontSizes.h3};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const Hint = styled.p`
  max-width: 44ch;
  text-wrap: balance;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`

export const Action = styled.div`
  margin-top: ${spacing.md};
`
