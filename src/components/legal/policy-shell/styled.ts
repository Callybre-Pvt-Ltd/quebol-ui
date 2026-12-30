import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, layout, palette, radii, spacing } from '@/styles/theme'

export const Page = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: ${palette.cream};
`

export const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: calc(720px + 2 * ${spacing['3xl']});
  min-width: 0;
  margin-inline: auto;
  padding: ${spacing['4xl']} ${layout.gutter} ${spacing['5xl']};
  outline: none;

  ${({ theme }) => theme.media.md} {
    padding-block: ${spacing['5xl']} ${spacing['6xl']};
  }
`

export const Title = styled.h1`
  font-size: ${fontSizes.section};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.03em;
  line-height: 1.2;
  color: ${palette.ink};
  overflow-wrap: anywhere;
`

export const Updated = styled.p`
  margin-top: ${spacing.xs};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.inkSoft};
`

export const Intro = styled.p`
  margin-top: ${spacing.lg};
  font-size: ${fontSizes.bodyLg};
  font-weight: ${fontWeights.medium};
  line-height: 1.6;
  color: ${palette.ink};
  overflow-wrap: anywhere;
`

export const Section = styled.section`
  margin-top: ${spacing['4xl']};
  min-width: 0;
`

export const Heading = styled.h2`
  font-size: ${fontSizes.h3};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.02em;
  color: ${palette.ink};
  overflow-wrap: anywhere;
`

export const SubHeading = styled.h3`
  margin-top: ${spacing.lg};
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const Body = styled.p`
  margin-top: ${spacing.sm};
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.regular};
  line-height: 1.65;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const List = styled.ul`
  margin-top: ${spacing.md};
  display: grid;
  gap: ${spacing.sm};
  padding-left: ${spacing.lg};
  list-style: disc;
  min-width: 0;
`

export const Item = styled.li`
  font-size: ${fontSizes.body};
  line-height: 1.6;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Callout = styled.div`
  margin-top: ${spacing.lg};
  display: grid;
  gap: ${spacing.sm};
  justify-items: start;
  min-width: 0;
  padding: ${spacing.lg};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Mail = styled.a`
  ${focusRing};
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
  text-decoration: underline;
  text-underline-offset: 4px;
  overflow-wrap: anywhere;
`
