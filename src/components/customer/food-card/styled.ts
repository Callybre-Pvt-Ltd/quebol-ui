import styled from 'styled-components'

import { clampLines, focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, tones, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Card = styled.article<{ $dim: boolean; $plain: boolean }>`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${({ $plain }) => ($plain ? `${spacing.md} 0` : `${spacing.lg} 0 ${spacing.xl}`)};
  border-bottom: 1px solid ${palette.line};

  img {
    filter: ${({ $dim }) => ($dim ? 'grayscale(1)' : 'none')};
    opacity: ${({ $dim }) => ($dim ? 0.5 : 1)};
  }
`

export const Top = styled.div<{ $plain: boolean }>`
  display: flex;
  align-items: ${({ $plain }) => ($plain ? 'center' : 'flex-start')};
  gap: ${spacing.lg};
  min-width: 0;
`

export const Text = styled.div`
  display: grid;
  flex: 1;
  align-content: start;
  gap: 3px;
  min-width: 0;
`

export const MetaTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px ${spacing.sm};
  min-height: 20px;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.semibold};
  color: ${brandVar.accentText};
`

export const MenuLine = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${spacing.sm};
  min-width: 0;

  > span:first-child {
    align-self: flex-start;
    margin-top: 4px;
  }
`

export const Leader = styled.span`
  flex: 1;
  border-bottom: 2px dotted ${palette.lineStrong};
`

export const Name = styled.h3`
  font-size: ${fontSizes.bodyLg};
  font-weight: ${fontWeights.semibold};
  line-height: 1.3;
  letter-spacing: -0.015em;
`

export const NameButton = styled.button`
  min-width: 0;
  color: ${palette.ink};
  text-align: left;
  overflow-wrap: break-word;
  ${focusRing};

  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }
`

export const Price = styled.p`
  flex-shrink: 0;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  font-variant-numeric: tabular-nums;
`

export const Desc = styled.p`
  max-width: 46ch;
  margin-top: 3px;
  font-size: ${fontSizes.label};
  line-height: 1.5;
  color: ${palette.inkSoft};
  ${clampLines(2)};
`

export const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0 ${spacing.md};
  min-width: 0;
  padding-top: 2px;
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkMuted};

  &:empty {
    display: none;
  }
`

export const Fact = styled.span<{ $spicy?: boolean }>`
  min-width: 0;
  font-weight: ${({ $spicy }) => ($spicy ? fontWeights.medium : fontWeights.regular)};
  color: ${({ $spicy }) => ($spicy ? tones.danger.fg : 'inherit')};
`

export const MediaColumn = styled.div<{ $photo: boolean }>`
  position: relative;
  z-index: 1;
  display: grid;
  flex-shrink: 0;
  justify-items: center;
  width: ${({ $photo }) => ($photo ? 'clamp(104px, 31vw, 128px)' : 'auto')};
  pointer-events: none;

  > :last-child {
    pointer-events: auto;
  }
`

export const Photo = styled.img`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  background: ${palette.canvasAlt};
  border-radius: ${radii.lg};
`

export const ActionAnchor = styled.div<{ $over: boolean }>`
  display: flex;
  justify-content: center;
  margin-top: ${({ $over }) => ($over ? '-20px' : 0)};

  > div {
    height: 38px;
    border-color: ${brandVar.border};
    border-radius: ${radii.sm};
    box-shadow: ${shadows.md};

    button {
      width: 32px;
    }

    button,
    span {
      color: ${brandVar.accentText};
    }

    span {
      min-width: 26px;
    }
  }
`

export const ActionBtn = styled.button<{ $plain: boolean }>`
  min-width: ${({ $plain }) => ($plain ? '72px' : '90px')};
  height: 38px;
  padding: 0 ${({ $plain }) => ($plain ? spacing.md : spacing.lg)};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  white-space: nowrap;
  color: ${brandVar.accentText};
  background: ${palette.white};
  border: 1px solid ${brandVar.border};
  border-radius: ${radii.sm};
  box-shadow: ${({ $plain }) => ($plain ? 'none' : shadows.md)};
  touch-action: manipulation;
  transition:
    transform ${transitions.fast},
    color ${transitions.fast},
    background ${transitions.fast};
  ${focusRing};

  &:active {
    transform: scale(0.96);
  }

  @media (hover: hover) {
    &:hover {
      color: ${brandVar.onPrimary};
      background: ${brandVar.primary};
    }
  }
`

export const SoldOut = styled.span`
  padding: 5px 10px;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  text-align: center;
  color: ${palette.inkSoft};
  background: ${palette.canvasAlt};
  border-radius: ${radii.xs};
`

export const PortionRow = styled.div`
  position: relative;
  z-index: 1;
`
