import styled from 'styled-components'

import { truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Page = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.lg};
  min-width: 0;
`

export const List = styled.ul`
  list-style: none;
`

export const Row = styled.li<{ $dim: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.md} ${spacing.lg};
  border-top: 1px solid ${palette.line};

  > :first-child {
    opacity: ${({ $dim }) => ($dim ? 0.5 : 1)};
  }
`

export const Main = styled.div`
  display: grid;
  flex: 1 1 200px;
  gap: 2px;
  min-width: 0;
`

export const NameRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.xs} ${spacing.sm};
  min-width: 0;
`

export const Name = styled.span`
  ${truncate};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
`

export const Meta = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const RowActions = styled.div`
  display: flex;
  flex: 1 1 100%;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 0 0 auto;
  }
`

export const RolePick = styled.div`
  flex: 1 1 140px;
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    flex: 0 0 160px;
  }
`

export const Roles = styled.dl`
  display: grid;
  gap: ${spacing.md} ${spacing.xl};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  dt {
    font-size: ${fontSizes.bodySm};
    font-weight: ${fontWeights.semibold};
  }

  dd {
    font-size: ${fontSizes.label};
    color: ${palette.inkSoft};
  }
`
