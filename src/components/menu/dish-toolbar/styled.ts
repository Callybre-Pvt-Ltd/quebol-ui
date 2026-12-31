import styled from 'styled-components'

import { neoSurface } from '@/styles/mixins'
import { shadows, spacing } from '@/styles/theme'

export const Bar = styled.div`
  ${neoSurface()};
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.md};
  box-shadow: ${shadows.sm};
`

export const Line = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    min-height: 40px;
  }
`

export const SearchSlot = styled.div`
  flex: 1 1 100%;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 1 1 220px;
  }
`

export const SelectSlot = styled.div`
  flex: 1 1 130px;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 0 0 164px;
  }
`

export const DensitySlot = styled.div`
  display: none;

  ${({ theme }) => theme.media.md} {
    display: block;
    margin-left: auto;
  }
`

export const TickAll = styled.div<{ $always: boolean }>`
  display: ${({ $always }) => ($always ? 'block' : 'none')};

  ${({ theme }) => theme.media.md} {
    display: block;
    margin-left: 28px;
  }
`
