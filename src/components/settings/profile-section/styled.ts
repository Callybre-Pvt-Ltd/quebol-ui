import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Photos = styled.div`
  display: grid;
  gap: ${spacing.xl};

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: 180px minmax(0, 1fr);
  }
`
