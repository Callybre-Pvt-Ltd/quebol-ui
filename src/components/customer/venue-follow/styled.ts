import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`

export const FollowLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
  min-height: 44px;
  padding: 0 ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
  ${focusRing};

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: ${palette.inkSoft};
  }

  @media (hover: hover) {
    &:hover {
      border-color: ${palette.lineStrong};
    }
  }
`
