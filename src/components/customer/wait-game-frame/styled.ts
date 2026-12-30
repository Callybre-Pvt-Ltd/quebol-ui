import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${spacing.md};
  margin: 0;
`

export const Stat = styled.div`
  min-width: 0;

  dt {
    font-size: ${fontSizes.label};
    color: ${palette.inkSoft};
  }

  dd {
    margin: 0;
    font-size: ${fontSizes.h3};
    font-weight: ${fontWeights.semibold};
    font-variant-numeric: tabular-nums;
  }
`

export const TimerTrack = styled.div`
  height: 4px;
  margin: ${spacing.md} 0;
  overflow: hidden;
  background: ${palette.line};
  border-radius: ${radii.full};
`

export const TimerFill = styled.div.attrs<{ $progress: number }>(({ $progress }) => ({
  style: { transform: `scaleX(${$progress})` },
}))<{ $progress: number }>`
  height: 100%;
  background: ${brandVar.primary};
  transform-origin: left;
`

export const Arena = styled.div`
  position: relative;
  height: min(340px, 46dvh);
  overflow: hidden;
  touch-action: none;
  user-select: none;
  background: ${palette.cream};
  border-radius: ${radii.md};
`

export const Message = styled.p`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  gap: ${spacing.xs};
  margin: 0;
  padding: ${spacing.xl};
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  text-align: center;

  strong {
    font-size: ${fontSizes.h3};
    font-weight: ${fontWeights.semibold};
    color: ${palette.ink};
  }
`

export const Streak = styled.p`
  position: absolute;
  right: 0;
  bottom: ${spacing.sm};
  left: 0;
  margin: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
  text-align: center;
  pointer-events: none;
`
