import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Page = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 520px);
  place-content: center;
  padding: ${spacing['3xl']} var(--guest-gutter);
`
