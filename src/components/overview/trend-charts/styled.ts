import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Pair = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;

  > * {
    min-width: 0;
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`
