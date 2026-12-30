import styled from 'styled-components'

import { neoSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, layout, palette, shadows, spacing } from '@/styles/theme'

export const Stack = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Tools = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.md};

  ${({ theme }) => theme.media.lg} {
    padding: ${spacing.md} ${spacing.lg};
  }
`

export const BulkSlot = styled.div`
  display: grid;
  flex: 1 1 100%;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.sm};
  min-width: 0;

  ${({ theme }) => theme.media.xl} {
    flex: 0 1 360px;
    margin-left: auto;
  }
`

export const Rows = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid ${palette.line};
`

export const More = styled.div`
  display: flex;
  justify-content: center;
  padding: ${spacing.md};
  border-top: 1px solid ${palette.line};
`

export const ApplyBar = styled.div`
  ${neoSurface()};
  position: sticky;
  bottom: calc(${layout.bottomNav} + ${spacing.sm} + env(safe-area-inset-bottom, 0px));
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.md};
  box-shadow: ${shadows.lg};

  ${({ theme }) => theme.media.md} {
    bottom: ${spacing.lg};
  }
`

export const Count = styled.p`
  flex: 1 1 140px;
  min-width: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
`
