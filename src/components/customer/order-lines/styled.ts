import styled from 'styled-components'

import { fontSizes, palette, spacing } from '@/styles/theme'

export const List = styled.ul`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  font-size: ${fontSizes.bodySm};
  list-style: none;
`

export const Line = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Quantity = styled.span`
  flex-shrink: 0;
  min-width: 28px;
  color: ${palette.inkSoft};
  font-variant-numeric: tabular-nums;
`

export const Text = styled.span`
  display: grid;
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
`

export const Name = styled.span`
  color: ${palette.ink};
`

export const Small = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Amount = styled.span`
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
`
