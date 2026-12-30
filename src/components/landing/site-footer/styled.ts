import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, layout, palette, radii, spacing } from '@/styles/theme'

export const Shell = styled.footer`
  min-width: 0;
  background: ${palette.cream};
  border-top: 1px solid ${palette.line};
`

export const Inner = styled.div`
  width: 100%;
  max-width: 1320px;
  min-width: 0;
  margin-inline: auto;
  padding: ${spacing['3xl']} ${layout.gutter} calc(${spacing['2xl']} + env(safe-area-inset-bottom));
`

export const Top = styled.div`
  display: grid;
  gap: ${spacing['4xl']};
  min-width: 0;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  }
`

export const BrandBlock = styled.div`
  display: grid;
  align-content: start;
  justify-items: start;
  gap: ${spacing.sm};
  min-width: 0;
`

export const BrandLink = styled(Link)`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  border-radius: ${radii.sm};
`

export const Tagline = styled.p`
  max-width: 32ch;
  font-size: ${fontSizes.bodySm};
  line-height: 1.6;
  color: ${palette.inkSoft};
`

export const Groups = styled.nav`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(132px, 100%), 1fr));
  gap: ${spacing['3xl']} ${spacing.xl};
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr)) minmax(0, 1.5fr);
  }
`

export const Group = styled.div`
  display: grid;
  align-content: start;
  justify-items: start;
  min-width: 0;

  &:last-child {
    grid-column: 1 / -1;
  }

  ${({ theme }) => theme.media.md} {
    &:last-child {
      grid-column: auto;
    }
  }
`

export const GroupTitle = styled.p`
  margin-bottom: ${spacing.xs};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

const linkStyle = css`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-height: 40px;
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
  border-radius: ${radii.xs};

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
      text-decoration: underline;
      text-underline-offset: 4px;
    }
  }
`

export const Item = styled(Link)`
  ${linkStyle};
`

export const Anchor = styled.a`
  ${linkStyle};
`

export const Bottom = styled.p`
  margin-top: ${spacing['4xl']};
  padding-top: ${spacing.xl};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  border-top: 1px solid ${palette.line};
`
