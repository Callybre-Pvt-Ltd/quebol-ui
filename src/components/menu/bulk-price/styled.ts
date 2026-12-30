import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Form = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`

export const Note = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Lines = styled.ul`
  max-height: 280px;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const Line = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.bodySm};
  border-bottom: 1px solid ${palette.line};

  &:last-child {
    border-bottom: none;
  }
`

export const LineName = styled.span`
  min-width: 0;
  overflow-wrap: anywhere;
`

export const Prices = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
  font-variant-numeric: tabular-nums;

  svg {
    width: 14px;
    height: 14px;
    color: ${palette.inkMuted};
  }
`

export const Before = styled.span<{ $changed: boolean }>`
  color: ${({ $changed }) => ($changed ? palette.inkMuted : palette.ink)};
`

export const After = styled.strong`
  font-weight: ${fontWeights.semibold};
`

export const More = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkMuted};
`
