import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const Wrap = styled.div`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Line = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(76px, 120px) auto;
  align-items: start;
  gap: ${spacing.sm};
  min-width: 0;

  > button {
    margin-top: 2px;
  }
`

export const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
  margin-left: -${spacing.md};
`
