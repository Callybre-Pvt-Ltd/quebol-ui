import styled from 'styled-components'

import { cardGrid } from '@/styles/mixins'
import { spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};
  min-width: 0;
`

export const List = styled.div`
  ${cardGrid('300px')};
  align-items: start;
  gap: ${spacing.md};
`
