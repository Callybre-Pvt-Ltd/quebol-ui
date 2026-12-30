import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Dish = styled.span`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  overflow-wrap: anywhere;

  > :last-child {
    min-width: 0;
  }
`

export const Price = styled.span`
  font-variant-numeric: tabular-nums;
`
