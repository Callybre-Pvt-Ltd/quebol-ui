import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Fields = styled.div`
  display: grid;
  gap: ${spacing.lg};
`

export const Pair = styled.div`
  display: grid;
  gap: ${spacing.lg};
  align-items: start;

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`
