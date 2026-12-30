import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Line = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(76px, 120px) auto;
  align-items: center;
  gap: ${spacing.sm};
  width: 100%;
  min-width: 0;
`
