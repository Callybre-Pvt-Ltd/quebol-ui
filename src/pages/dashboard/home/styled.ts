import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Page = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.xl};
  min-width: 0;
`

export const Stack = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Split = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;

  > * {
    min-width: 0;
  }

  ${({ theme }) => theme.media.xl} {
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  }
`
