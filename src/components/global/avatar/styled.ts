import styled from 'styled-components'

import { fontWeights, palette } from '@/styles/theme'

export const Circle = styled.span<{ $size: number }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => `${$size}px`};
  height: ${({ $size }) => `${$size}px`};
  font-size: ${({ $size }) => `${Math.round($size * 0.38)}px`};
  font-weight: ${fontWeights.semibold};
  color: ${palette.canvas};
  background: ${palette.ink};
  border-radius: 50%;
`
