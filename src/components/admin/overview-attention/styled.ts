import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Items = styled.ul`
  display: grid;
  gap: ${spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const Item = styled(Link)`
  ${focusRing};
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: ${spacing.md};
  min-height: 48px;
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  background: ${palette.cream};
  border-radius: ${radii.md};

  svg {
    width: 18px;
    height: 18px;
    color: ${palette.inkSoft};
  }

  @media (hover: hover) {
    &:hover {
      text-decoration: underline;
    }
  }
`
