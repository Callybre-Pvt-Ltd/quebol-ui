import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'

export { Title } from '@/components/landing/section/styled'

export const Layout = styled.div`
  display: grid;
  gap: ${spacing['3xl']};
  min-width: 0;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
    gap: ${spacing['6xl']};
  }
`

export const Intro = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.md};
  min-width: 0;
`

export const Contact = styled.p`
  font-size: ${fontSizes.body};
  color: ${palette.inkSoft};
`

export const MailLink = styled.a`
  ${focusRing};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
  text-decoration: underline;
  text-decoration-color: ${palette.lineStrong};
  text-underline-offset: 4px;
  border-radius: ${radii.xs};
`

export const List = styled.div`
  display: grid;
  min-width: 0;
  border-top: 1px solid ${palette.line};
`

export const Item = styled.details`
  min-width: 0;
  border-bottom: 1px solid ${palette.line};
`

export const Question = styled.summary`
  ${focusRing};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.lg};
  min-height: 60px;
  padding-block: ${spacing.lg};
  font-size: ${fontSizes.bodyLg};
  font-weight: ${fontWeights.medium};
  line-height: 1.45;
  color: ${palette.ink};
  cursor: pointer;
  list-style: none;
  border-radius: ${radii.sm};

  &::-webkit-details-marker {
    display: none;
  }

  svg {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    color: ${palette.inkSoft};
    stroke-width: 1.75;
    transition: transform ${transitions.standard};
  }

  details[open] > & svg {
    transform: rotate(180deg);
  }
`

export const Answer = styled.p`
  max-width: 64ch;
  padding-bottom: ${spacing.xl};
  font-size: ${fontSizes.body};
  line-height: 1.65;
  color: ${palette.inkSoft};
`
