import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const List = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border-top: 1px solid ${palette.line};
`

export const Game = styled.button`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  min-width: 0;
  min-height: 56px;
  padding: ${spacing.sm} 0;
  text-align: left;
  background: none;
  ${focusRing};

  &:not(:last-child) {
    border-bottom: 1px solid ${palette.line};
  }

  svg {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    color: ${palette.inkSoft};
  }
`

export const Copy = styled.span`
  display: grid;
  min-width: 0;
`

export const Name = styled.span`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
`

export const Blurb = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`
