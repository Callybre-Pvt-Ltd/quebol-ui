import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Hero = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
`

export const Cover = styled.img`
  width: 100%;
  height: clamp(132px, 38vw, 220px);
  object-fit: cover;
  background: ${palette.canvasAlt};

  ${({ theme }) => theme.media.lg} {
    height: 240px;
    border-radius: 0 0 ${radii.xl} ${radii.xl};
  }
`

export const Info = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
  min-width: 0;
  padding: ${spacing.lg} var(--guest-gutter, 14px) ${spacing.sm};

  ${({ theme }) => theme.media.md} {
    padding-top: ${spacing.xl};
  }
`

export const Identity = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
  min-width: 0;
`

export const Logo = styled.img`
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  object-fit: cover;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
`

export const Names = styled.div`
  display: grid;
  flex: 1;
  gap: 2px;
  min-width: 0;
`

export const Name = styled.h1`
  font-size: ${fontSizes.section};
  font-weight: ${fontWeights.bold};
  line-height: 1.1;
  letter-spacing: -0.035em;
  text-wrap: balance;
  overflow-wrap: anywhere;
`

export const Cuisine = styled.p`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Place = styled.span`
  flex-shrink: 0;
  max-width: 40%;
  margin-top: 4px;
  padding: 4px 9px;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.semibold};
  color: ${brandVar.accentText};
  background: ${brandVar.surfaceTint};
  border-radius: ${radii.xs};
  overflow-wrap: anywhere;
`

export const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px ${spacing.md};
  min-width: 0;
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};

  &:empty {
    display: none;
  }
`

export const Fact = styled.span<{ $good?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  font-weight: ${({ $good }) => ($good ? fontWeights.semibold : fontWeights.regular)};
  color: ${({ $good }) => ($good ? tones.success.fg : 'inherit')};
  font-variant-numeric: tabular-nums;

  strong {
    font-weight: ${fontWeights.semibold};
    color: ${palette.ink};
  }

  svg {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
    color: ${brandVar.primary};
    fill: ${brandVar.primary};
  }
`

export const InfoToggle = styled.button<{ $open: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  min-height: 32px;
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
  ${focusRing};

  svg {
    width: 14px;
    height: 14px;
    transform: rotate(${({ $open }) => ($open ? '180deg' : '0deg')});
    transition: transform ${transitions.fast};
  }
`

export const Details = styled.div`
  display: grid;
  gap: ${spacing.md};
  padding-bottom: ${spacing.sm};
`

export const Description = styled.p`
  max-width: 62ch;
  font-size: ${fontSizes.bodySm};
  line-height: 1.55;
  color: ${palette.inkSoft};
  text-wrap: pretty;
  overflow-wrap: anywhere;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm} ${spacing.xl};
`

export const Action = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  color: ${brandVar.accentText};
  ${focusRing};

  svg {
    width: 16px;
    height: 16px;
  }

  @media (hover: hover) {
    &:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
`
