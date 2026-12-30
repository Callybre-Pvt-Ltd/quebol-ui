import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { chart, fontSizes, fontWeights, palette, radii, shadows, spacing, transitions } from '@/styles/theme'

const SCALE = '52px'

export const Wrap = styled.div`
  min-width: 0;
`

export const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px ${spacing.lg};
  margin-bottom: ${spacing.md};
`

export const SummaryItem = styled.div<{ $accent?: boolean }>`
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 4px 10px;
  background: ${({ $accent }) => ($accent ? 'rgba(255, 159, 28, 0.12)' : palette.cream)};
  border: 1px solid ${({ $accent }) => ($accent ? 'rgba(255, 159, 28, 0.35)' : palette.line)};
  border-radius: ${radii.full};

  span {
    font-size: ${fontSizes.micro};
    color: ${palette.inkSoft};
  }

  strong {
    font-size: ${fontSizes.labelSm};
    font-weight: ${fontWeights.bold};
    font-variant-numeric: tabular-nums;
    color: ${palette.ink};
  }
`

export const Plot = styled.div<{ $height: number }>`
  display: grid;
  grid-template-columns: ${SCALE} minmax(0, 1fr);
  height: ${({ $height }) => `${$height}px`};
`

export const Scale = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin: -7px 0;
  padding-right: 8px;
  font-size: ${fontSizes.micro};
  font-variant-numeric: tabular-nums;
  text-align: right;
  color: ${palette.inkMuted};
`

export const Axis = styled.div`
  position: relative;
  min-width: 0;
`

export const Grid = styled.div`
  position: absolute;
  inset: 0;
  border-top: 1px dashed ${chart.grid};
  border-bottom: 1px solid ${palette.lineStrong};

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    right: 0;
    left: 0;
    border-top: 1px dashed ${chart.grid};
  }
`

export const AvgLine = styled.div<{ $share: number; $color: string }>`
  position: absolute;
  right: 0;
  bottom: ${({ $share }) => `${$share * 100}%`};
  left: 0;
  border-top: 1.5px dashed ${({ $color }) => $color};
  opacity: 0.55;
  pointer-events: none;

  span {
    position: absolute;
    top: -16px;
    right: 2px;
    padding: 0 5px;
    font-size: 0.625rem;
    font-weight: ${fontWeights.semibold};
    font-variant-numeric: tabular-nums;
    color: ${palette.inkSoft};
    background: ${palette.white};
    border-radius: ${radii.xs};
  }
`

export const SvgLayer = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
`

export const Columns = styled.div`
  position: relative;
  display: flex;
  height: 100%;
`

export const Column = styled.div`
  position: relative;
  display: flex;
  flex: 1;
  align-items: flex-end;
  justify-content: center;
  min-width: 0;
  padding: 0 2px;
  cursor: pointer;
`

export const Bar = styled.div<{ $share: number; $dim: boolean; $peak: boolean; $color: string }>`
  width: 100%;
  max-width: 28px;
  height: ${({ $share }) => `${Math.max($share * 100, $share > 0 ? 2 : 0)}%`};
  background: ${({ $peak, $color }) =>
    $peak
      ? $color
      : `linear-gradient(to top, color-mix(in srgb, ${$color} 45%, #FFFFFF), ${$color})`};
  border-radius: 6px 6px 0 0;
  box-shadow: ${({ $peak, $color }) =>
    $peak ? `0 2px 10px color-mix(in srgb, ${$color} 35%, transparent)` : 'none'};
  opacity: ${({ $dim }) => ($dim ? 0.38 : 1)};
  transition:
    opacity ${transitions.fast},
    height 260ms cubic-bezier(0.22, 1, 0.36, 1),
    filter ${transitions.fast};
`

export const Tip = styled.div<{ $at: number }>`
  position: absolute;
  top: -12px;
  left: ${({ $at }) => `clamp(72px, ${$at * 100}%, calc(100% - 72px))`};
  z-index: 2;
  display: grid;
  gap: 2px;
  min-width: 96px;
  max-width: 200px;
  padding: 7px 12px;
  font-size: ${fontSizes.labelSm};
  text-align: center;
  color: ${palette.canvasAlt};
  white-space: nowrap;
  background: ${palette.ink};
  border-radius: ${radii.md};
  box-shadow: ${shadows.lg};
  transform: translateX(-50%);
  pointer-events: none;

  strong {
    font-size: ${fontSizes.bodySm};
    font-weight: ${fontWeights.bold};
    font-variant-numeric: tabular-nums;
    color: ${palette.white};
  }
`

export const TipMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.6875rem;
  color: rgba(255, 251, 243, 0.78);

  em {
    font-style: normal;
    font-weight: ${fontWeights.semibold};
    color: #ffbf5c;
  }
`

export const Ticks = styled.div`
  display: flex;
  height: 22px;
  margin-left: ${SCALE};
  padding-top: 6px;
`

export const Tick = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
  font-size: ${fontSizes.micro};
  color: ${palette.inkMuted};

  span {
    position: absolute;
    left: 50%;
    white-space: nowrap;
    transform: translateX(-50%);
  }
`

export const Details = styled.details`
  margin-top: ${spacing.sm};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};

  summary {
    ${focusRing};
    width: fit-content;
    padding: 4px 0;
    cursor: pointer;
  }

  table {
    display: block;
    max-height: 240px;
    overflow-y: auto;
  }

  th,
  td {
    padding: 4px ${spacing.lg} 4px 0;
    font-variant-numeric: tabular-nums;
    text-align: left;
  }

  th {
    font-weight: ${fontWeights.medium};
    color: ${palette.inkMuted};
  }
`
