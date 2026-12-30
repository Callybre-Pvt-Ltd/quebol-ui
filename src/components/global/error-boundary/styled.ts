import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Wrap = styled.div<{ $inline: boolean }>`
  display: grid;
  justify-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  width: 100%;
  padding: ${({ $inline }) => ($inline ? spacing.md : spacing.xl)};
  text-align: center;
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const Title = styled.p`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.black};
  color: ${palette.ink};
  overflow-wrap: anywhere;
`

export const Body = styled.p`
  max-width: 44ch;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  line-height: 1.5;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`
