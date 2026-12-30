import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones } from '@/styles/theme'

export const Wrap = styled.div`
  display: grid;
  place-items: center;
  min-height: 60svh;
  min-width: 0;
  padding: ${spacing.lg};
`

export const Card = styled.div`
  display: grid;
  gap: ${spacing.md};
  width: min(480px, 100%);
  min-width: 0;
  padding: ${spacing['2xl']} ${spacing.xl};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};

  ${({ theme }) => theme.media.sm} {
    padding: ${spacing['3xl']};
  }
`

export const IconFrame = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: ${tones.neutral.fg};
  background: ${tones.neutral.bg};
  border-radius: ${radii.md};

  svg {
    width: 20px;
    height: 20px;
    stroke-width: 1.75;
  }
`

export const Title = styled.h1`
  font-size: ${fontSizes.h1};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: ${palette.ink};
  overflow-wrap: anywhere;
`

export const Body = styled.p`
  font-size: ${fontSizes.body};
  line-height: 1.55;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Note = styled.p`
  min-width: 0;
  padding: ${spacing.md};
  font-size: ${fontSizes.bodySm};
  line-height: 1.5;
  color: ${palette.ink};
  background: ${palette.cream};
  border-radius: ${radii.md};
  overflow-wrap: anywhere;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm} ${spacing.lg};
  min-width: 0;
  margin-top: ${spacing.sm};
`

export const Contact = styled.a`
  ${focusRing};
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
  text-decoration: underline;
  text-decoration-color: ${palette.lineStrong};
  text-underline-offset: 4px;
  border-radius: ${radii.sm};
`
