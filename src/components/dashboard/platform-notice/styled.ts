import styled from 'styled-components'

import { layout, spacing } from '@/styles/theme'

export const Slot = styled.div`
  display: grid;
  gap: ${spacing.sm};
  padding: ${spacing.lg} ${layout.gutter} 0;
`
