import styled from 'styled-components'

import { borders, fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Card = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.lg};
  background: ${palette.white};
  border: ${borders.thin};
  border-radius: ${radii.lg};

  ${({ theme }) => theme.media.sm} {
    padding: ${spacing.xl};
  }

`

export const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};
`

export const Title = styled.h2`
  margin: 0;
  min-width: 0;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
`

export const Hint = styled.p`
  margin: 0;
  max-width: 62ch;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
  line-height: 1.5;
`

export const Facts = styled.dl`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  margin: 0;

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`

export const Fact = styled.div`
  min-width: 0;
`

export const Key = styled.dt`
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};
`

export const Value = styled.dd`
  margin: 0;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  overflow-wrap: anywhere;
`

export const ErrorText = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.chili};
`

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};

  ${({ theme }) => theme.media.sm} {
    flex-direction: row;
    flex-wrap: wrap;
  }
`
