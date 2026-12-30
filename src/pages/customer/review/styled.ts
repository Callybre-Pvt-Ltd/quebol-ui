import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Page = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: ${spacing.lg};
  width: 100%;
  max-width: 640px;
  min-width: 0;
  margin-inline: auto;
  padding: ${spacing['2xl']} var(--guest-gutter) ${spacing['3xl']};
`

export const Title = styled.h1`
  font-size: ${fontSizes.h1};
  font-weight: ${fontWeights.semibold};
`

export const Hint = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`
