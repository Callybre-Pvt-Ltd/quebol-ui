import styled, { keyframes } from 'styled-components'

import { fontSizes, palette, radii, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

const pulse = keyframes`
  from { opacity: 0.35; }
  to { opacity: 1; }
`

export const Wrap = styled.div`
  display: grid;
  gap: ${spacing.md};
`

export const Track = styled.progress`
  width: 100%;
  height: 8px;
  overflow: hidden;
  appearance: none;
  background: ${palette.canvas};
  border: 0;
  border-radius: ${radii.full};

  &::-webkit-progress-bar {
    background: ${palette.canvas};
  }

  &::-webkit-progress-value {
    background: ${brandVar.primary};
    border-radius: ${radii.full};
  }

  &::-moz-progress-bar {
    background: ${brandVar.primary};
    border-radius: ${radii.full};
  }

  &:indeterminate {
    animation: ${pulse} 900ms ease-in-out infinite alternate;
  }

  &:indeterminate::-webkit-progress-bar {
    background: ${brandVar.primary};
  }

  @media (prefers-reduced-motion: reduce) {
    &:indeterminate {
      animation: none;
    }
  }
`

export const Note = styled.p`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`

export const Foot = styled.div`
  display: flex;
  justify-content: flex-end;
`
