import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Grow = styled.div`
  flex: 1;
  min-width: 0;
`
