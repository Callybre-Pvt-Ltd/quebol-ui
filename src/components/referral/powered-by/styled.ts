import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Footer = styled.footer`
  display: flex;
  justify-content: center;
  margin-top: ${spacing.xl};
  padding: ${spacing.lg} ${spacing.lg} 0;
  border-top: 1px solid ${palette.line};
`

export const Link = styled.a`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px 8px;
  min-width: 0;
  max-width: 100%;
  font-size: ${fontSizes.micro};
  color: ${palette.inkMuted};
  text-align: center;
  ${focusRing};

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
    }
  }
`

export const Brand = styled.span`
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const Cta = styled.span`
  text-decoration: underline;
  text-decoration-color: ${palette.lineStrong};
  text-underline-offset: 3px;
`
