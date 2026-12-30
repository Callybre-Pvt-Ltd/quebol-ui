import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing, tones } from '@/styles/theme'

export const Board = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: ${spacing['2xl']};
  padding: ${spacing.xl};
`

export const Gauge = styled.div`
  position: relative;
  width: 100%;
  height: 32px;
  overflow: hidden;
  background: ${palette.white};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.sm};
`

export const Zone = styled.div<{ $width: number }>`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: ${({ $width }) => $width}%;
  background: ${tones.success.border};
  transform: translateX(-50%);
`

export const Needle = styled.div.attrs<{ $left: number }>(({ $left }) => ({
  style: { left: `${$left}%` },
}))<{ $left: number }>`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 4px;
  margin-left: -2px;
  background: ${palette.ink};
`

export const Pop = styled.span<{ $bad: boolean }>`
  min-height: 24px;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  color: ${({ $bad }) => ($bad ? tones.danger.fg : tones.success.fg)};
`
