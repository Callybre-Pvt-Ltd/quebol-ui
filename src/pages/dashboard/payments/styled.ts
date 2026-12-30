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
  gap: ${spacing.lg};
  min-width: 0;
`
