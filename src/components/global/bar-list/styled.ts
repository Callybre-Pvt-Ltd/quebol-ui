import styled from 'styled-components'

import { truncate } from '@/styles/mixins'
import { chart, fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const List = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Item = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 6px ${spacing.md};
  align-items: baseline;
  min-width: 0;
  font-size: ${fontSizes.bodySm};
`

export const Label = styled.span`
  ${truncate};
`

export const Value = styled.span`
  font-weight: ${fontWeights.medium};
  font-variant-numeric: tabular-nums;
`

export const Meta = styled.span`
  margin-left: ${spacing.sm};
  font-weight: ${fontWeights.regular};
  color: ${palette.inkMuted};
`

export const Track = styled.span`
  grid-column: 1 / -1;
  height: 6px;
  overflow: hidden;
  background: ${palette.canvas};
  border-radius: ${radii.full};
`

export const Fill = styled.span<{ $share: number }>`
  display: block;
  width: ${({ $share }) => `${$share * 100}%`};
  height: 100%;
  background: ${chart.primary};
  border-radius: ${radii.full};
`
