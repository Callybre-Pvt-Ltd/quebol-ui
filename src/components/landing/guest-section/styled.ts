import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export { Lead, Title } from '@/components/landing/section/styled'

export const Split = styled.div`
  display: grid;
  gap: ${spacing['3xl']};
  min-width: 0;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
    align-items: center;
    gap: ${spacing['6xl']};
  }
`

export const Intro = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.md};
  min-width: 0;
  max-width: 560px;
`

export const List = styled.ul`
  display: grid;
  min-width: 0;
  margin-top: ${spacing['2xl']};
`

export const Item = styled.li`
  display: grid;
  gap: ${spacing.xs};
  min-width: 0;
  padding-block: ${spacing['2xl']};

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid ${palette.line};
  }
`

export const ItemTitle = styled.h3`
  font-size: ${fontSizes.subheading};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.01em;
  color: ${palette.ink};
`

export const Body = styled.p`
  font-size: ${fontSizes.body};
  line-height: 1.6;
  color: ${palette.inkSoft};
`
