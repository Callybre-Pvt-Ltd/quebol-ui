import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, shadows } from '@/styles/theme'

export const ConsoleCard = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 48px;
  padding: 8px 12px;
  color: ${palette.ink};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
  box-shadow: ${shadows.sm};
`

export const ConsoleName = styled.span`
  display: block;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.bold};
  line-height: 1.3;
  color: ${palette.ink};
`

export const ConsoleMeta = styled.span`
  display: block;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.semibold};
  color: ${palette.inkSoft};
`
