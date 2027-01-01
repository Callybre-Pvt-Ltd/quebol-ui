import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Screen = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  width: 100%;
  padding-bottom: ${spacing['4xl']};

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
    padding-top: ${spacing.xl};
  }
`

export const Panel = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};
  width: 100%;
  max-width: 560px;
  margin-inline: auto;
  padding: ${spacing.lg} var(--guest-gutter);

  ${({ theme }) => theme.media.lg} {
    padding-top: ${spacing.xl};
    padding-left: 0;
  }
`

export const Form = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.xl};
  padding-top: ${spacing.xl};
  border-top: 1px solid ${palette.line};

  ${({ theme }) => theme.media.lg} {
    padding-top: 0;
    border-top: 0;
  }
`

export const Heading = styled.div`
  display: grid;
  gap: ${spacing.xs};
`

export const Title = styled.h2`
  font-size: ${fontSizes.h1};
  font-weight: ${fontWeights.bold};
  letter-spacing: -0.03em;
`

export const Hint = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`
