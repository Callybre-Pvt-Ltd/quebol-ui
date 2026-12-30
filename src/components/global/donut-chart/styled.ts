import styled from 'styled-components'

import { truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'

export const Wrap = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  justify-items: center;
  gap: ${spacing.lg};
  min-width: 0;

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: auto minmax(0, 1fr);
    justify-items: stretch;
  }
`

export const Ring = styled.div<{ $size: number }>`
  position: relative;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  flex-shrink: 0;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`

export const Center = styled.div`
  position: absolute;
  inset: 18%;
  display: grid;
  align-content: center;
  justify-items: center;
  text-align: center;
  pointer-events: none;
`

export const CenterValue = styled.strong`
  font-size: 1.0625rem;
  font-weight: ${fontWeights.bold};
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  color: ${palette.ink};
`

export const CenterLabel = styled.span`
  max-width: 90%;
  font-size: 0.625rem;
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
  ${truncate};
`

export const Legend = styled.ul`
  display: grid;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  min-width: 0;
`

export const LegendItem = styled.li<{ $dim: boolean }>`
  display: grid;
  grid-template-columns: 10px minmax(0, 1fr) auto 36px;
  align-items: center;
  gap: 8px;
  padding: 4px 6px;
  font-size: ${fontSizes.labelSm};
  border-radius: ${radii.sm};
  cursor: pointer;
  opacity: ${({ $dim }) => ($dim ? 0.45 : 1)};
  transition:
    opacity ${transitions.fast},
    background ${transitions.fast};

  &:hover {
    background: ${palette.cream};
  }
`

export const Dot = styled.span<{ $color: string }>`
  width: 9px;
  height: 9px;
  border-radius: ${radii.full};
  background: ${({ $color }) => $color};
`

export const LegendLabel = styled.span`
  color: ${palette.ink};
  font-weight: ${fontWeights.medium};
  ${truncate};
`

export const LegendValue = styled.span`
  font-weight: ${fontWeights.bold};
  font-variant-numeric: tabular-nums;
  color: ${palette.ink};
`

export const LegendMeta = styled.span`
  font-size: ${fontSizes.micro};
  font-variant-numeric: tabular-nums;
  text-align: right;
  color: ${palette.inkMuted};
`
