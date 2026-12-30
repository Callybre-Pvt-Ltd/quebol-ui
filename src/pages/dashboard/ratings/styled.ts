import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Page = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: ${spacing.lg};
  min-width: 0;
`
