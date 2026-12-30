import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, shadows, spacing } from '@/styles/theme'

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
  gap: ${spacing.lg};
  padding: ${spacing.lg};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.card};

  ${({ theme }) => theme.media.sm} {
    padding: ${spacing['2xl']};
  }
`

export const Heading = styled.div`
  display: grid;
  gap: ${spacing.xs};
`

export const Title = styled.h2`
  font-size: ${fontSizes.h2};
  font-weight: ${fontWeights.semibold};
`

export const Hint = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`
