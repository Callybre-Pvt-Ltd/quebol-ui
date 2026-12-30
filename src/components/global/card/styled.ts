import styled from 'styled-components'

import { neoSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const StyledCard = styled.section`
  ${neoSurface()};
  display: flex;
  flex-direction: column;
  min-width: 0;
`

export const Head = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 6px ${spacing.sm};
  padding: ${spacing.md} ${spacing.md} 0;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.sm} ${spacing.md};
    padding: ${spacing.lg} ${spacing.lg} 0;
  }
`

export const Heading = styled.div`
  display: grid;
  gap: 2px;
  min-width: 0;
`

export const Title = styled.h2`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  line-height: 1.35;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.body};
    line-height: 1.4;
  }
`

export const Hint = styled.p`
  font-size: ${fontSizes.micro};
  color: ${palette.inkSoft};

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.label};
  }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 100%;

  ${({ theme }) => theme.media.md} {
    gap: ${spacing.sm};
  }
`

export const Body = styled.div<{ $flush: boolean }>`
  flex: 1;
  min-width: 0;
  padding: ${({ $flush }) => ($flush ? `${spacing.sm} 0 0` : spacing.md)};

  ${({ theme }) => theme.media.md} {
    padding: ${({ $flush }) => ($flush ? `${spacing.md} 0 0` : spacing.lg)};
  }
`
