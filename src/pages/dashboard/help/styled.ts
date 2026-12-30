import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Page = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Columns = styled.div`
  display: grid;
  align-items: start;
  gap: ${spacing.lg};
  min-width: 0;

  > * {
    min-width: 0;
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`
