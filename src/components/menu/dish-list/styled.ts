import styled from 'styled-components'

import { neoSurface, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const List = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Block = styled.section`
  ${neoSurface()};
  min-width: 0;
`

export const Head = styled.header`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  min-height: 48px;
  padding: ${spacing.xs} ${spacing.sm} ${spacing.xs} ${spacing.lg};

  > button {
    margin-left: auto;
  }
`

export const Title = styled.h2`
  ${truncate};
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
`

export const Count = styled.span`
  flex-shrink: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkMuted};
`

export const Rows = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Empty = styled.p`
  padding: ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  border-top: 1px solid ${palette.line};
`
