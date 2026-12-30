import styled from 'styled-components'
import { Link } from 'react-router-dom'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Guide = styled.details`
  border-top: 1px solid ${palette.line};

  &:first-of-type {
    border-top: none;
  }

  &[open] summary svg {
    transform: rotate(180deg);
  }
`

export const Question = styled.summary`
  ${focusRing};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  min-height: 48px;
  padding: ${spacing.sm} 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  list-style: none;
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: ${palette.inkMuted};
  }
`

export const Body = styled.div`
  display: grid;
  justify-items: start;
  gap: ${spacing.sm};
  padding-bottom: ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`

export const OpenLink = styled(Link)`
  ${focusRing};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  text-decoration: underline;
  text-underline-offset: 3px;
`
