import styled from 'styled-components'

import { spacing } from '@/styles/theme'

export const List = styled.div`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Line = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 76px auto auto;
  align-items: start;
  gap: ${spacing.sm};
  min-width: 0;

  > div {
    min-height: 44px;
  }

  > button {
    margin-top: 2px;
  }

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: minmax(0, 1fr) 112px auto auto;
  }

  ${({ theme }) => theme.media.md} {
    > div {
      min-height: 40px;
    }
  }
`

export const AddLine = styled.div`
  margin-left: -${spacing.md};
`
