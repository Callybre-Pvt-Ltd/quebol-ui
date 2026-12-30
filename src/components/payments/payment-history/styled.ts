import styled from 'styled-components'

import { cardGrid } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};

  & > * {
    min-width: 0;
  }

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    gap: ${spacing['2xl']};
  }
`

export const Title = styled.h2`
  margin: 0;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
`

export const Hint = styled.p`
  margin: ${spacing.xs} 0 0;
  max-width: 62ch;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
  line-height: 1.5;
`

export const FilterSlot = styled.div`
  ${({ theme }) => theme.media.md} {
    flex: 0 0 220px;
  }
`

export const List = styled.div`
  ${cardGrid('300px')};
  gap: ${spacing.md};

  ${({ theme }) => theme.media.lg} {
    gap: ${spacing.lg};
  }
`
