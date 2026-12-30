import styled from 'styled-components'
import type { LinkProps } from 'react-router-dom'

import { focusRing, neoSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Card = styled.article`
  ${neoSurface()};
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.lg};
`

export const Top = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
`

export const DateText = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkMuted};
`

export const Body = styled.p`
  font-size: ${fontSizes.bodySm};
  line-height: 1.5;
  overflow-wrap: anywhere;
`

export const Quiet = styled(Body)`
  color: ${palette.inkMuted};
`

export const Improve = styled(Body)`
  color: ${palette.inkSoft};

  strong {
    font-weight: ${fontWeights.medium};
    color: ${palette.ink};
  }
`

export const OrderLink = styled.a<Partial<LinkProps>>`
  ${focusRing};
  justify-self: start;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  text-decoration: underline;
  text-underline-offset: 3px;
`
