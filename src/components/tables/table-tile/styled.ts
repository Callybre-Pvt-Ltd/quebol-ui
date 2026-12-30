import styled, { css } from 'styled-components'

import { focusRing, neoSurface, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, shadows, spacing, transitions } from '@/styles/theme'

export const Tile = styled.button<{ $alert: boolean }>`
  ${neoSurface()};
  ${focusRing};
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  width: 100%;
  min-width: 0;
  min-height: 116px;
  padding: ${spacing.lg};

  ${({ theme }) => theme.media.md} {
    min-height: 140px;
  }

  text-align: left;
  transition:
    border-color ${transitions.fast},
    box-shadow ${transitions.fast};

  ${({ $alert }) =>
    $alert &&
    css`
      border-color: ${palette.mango};
    `}

  @media (hover: hover) {
    &:hover {
      border-color: ${({ $alert }) => ($alert ? palette.mango : palette.lineStrong)};
      box-shadow: ${shadows.sm};
    }
  }
`

export const Top = styled.span`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Name = styled.span`
  ${truncate};
  font-size: ${fontSizes.bodyLg};
  font-weight: ${fontWeights.semibold};
`

export const Lines = styled.span`
  display: grid;
  gap: 2px;
  min-width: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};

  > span {
    ${truncate};
  }
`

export const Strong = styled.span`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
`

export const Foot = styled.span`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.sm};
  margin-top: auto;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};

  strong {
    font-size: ${fontSizes.bodySm};
    font-weight: ${fontWeights.semibold};
    font-variant-numeric: tabular-nums;
    color: ${palette.ink};
  }
`
