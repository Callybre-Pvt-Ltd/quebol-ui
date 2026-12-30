import styled, { keyframes } from 'styled-components'

import { fadeIn } from '@/styles/mixins'
import { fontSizes, palette, spacing } from '@/styles/theme'

const breathe = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
`

export const Page = styled.div`
  flex: 1;
  display: grid;
  place-items: center;
  min-height: 100dvh;
  padding: ${spacing.xl};
  background: ${palette.cream};
`

export const Panel = styled.div`
  display: grid;
  justify-items: center;
  gap: ${spacing.lg};
  width: min(100%, 320px);
  opacity: 0;
  animation: ${fadeIn} 200ms ease-out 200ms forwards;

  svg {
    animation: ${breathe} 1.6s ease-in-out infinite;
  }
`

export const Label = styled.p`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  text-align: center;
`
