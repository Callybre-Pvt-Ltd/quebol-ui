import styled from 'styled-components'

import { fontWeights, palette } from '@/styles/theme'

export const Circle = styled.span<{ $size: number }>`
  position: relative;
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

export const Photo = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
`
