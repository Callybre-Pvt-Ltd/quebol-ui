import styled from 'styled-components'

import { cardGrid } from '@/styles/mixins'
import { spacing } from '@/styles/theme'

export const Page = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.md};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.lg};
  }
`

export const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.sm};
  }
`

export const SearchSlot = styled.div`
  flex: 1 1 100%;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 1 1 260px;
    max-width: 420px;
  }
`

export const SelectSlot = styled.div`
  flex: 1 1 calc(50% - 3px);
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 0 0 168px;
  }
`

export const DateRange = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 200px));
  gap: ${spacing.sm};
`

export const StatusRow = styled.div`
  min-width: 0;
`

export const LoadingGrid = styled.div`
  ${cardGrid('288px')};
  gap: ${spacing.md};
`
