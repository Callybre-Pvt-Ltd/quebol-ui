import styled from 'styled-components'

import { clampLines, focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, tones, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
  min-width: 0;
`

export const Title = styled.h2`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  font-weight: ${fontWeights.bold};
  letter-spacing: -0.015em;
  color: ${palette.ink};

  &::before {
    content: '';
    width: 3px;
    height: 16px;
    background: ${brandVar.primary};
    border-radius: ${radii.full};
  }

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.h2};
  }
`

export const Rail = styled.div`
  display: flex;
  gap: 10px;
  margin-inline: calc(-1 * var(--guest-gutter, 0px));
  padding: 2px var(--guest-gutter, 0px) 8px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding-inline: var(--guest-gutter, 0px);
  ${hideScrollbar};
`

export const Tile = styled.button`
  display: flex;
  flex: 0 0 min(168px, 52vw);
  flex-direction: column;
  align-items: stretch;
  min-width: 0;
  overflow: hidden;
  padding: 0;
  text-align: left;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.xl};
  box-shadow: ${shadows.card};
  scroll-snap-align: start;
  transition:
    border-color ${transitions.fast},
    box-shadow ${transitions.fast},
    transform ${transitions.fast};
  ${focusRing};

  &:active {
    transform: scale(0.98);
  }

  @media (hover: hover) {
    &:hover {
      border-color: ${palette.lineStrong};
      box-shadow: ${shadows.sm};
    }
  }
`

export const Photo = styled.img`
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  background: ${palette.canvas};
  border-bottom: 1px solid ${palette.line};
`

export const PhotoFallback = styled.div<{ $veg: boolean }>`
  display: grid;
  place-items: center;
  width: 100%;
  height: 70px;
  background: ${({ $veg }) =>
    $veg
      ? 'linear-gradient(135deg, #EEF7F0 0%, #FFF6E6 100%)'
      : 'linear-gradient(135deg, #FCEFE9 0%, #FFF6E6 100%)'};
  border-bottom: 1px solid ${palette.line};

  svg {
    width: 22px;
    height: 22px;
    color: ${({ $veg }) => ($veg ? tones.success.fg : brandVar.accentText)};
    opacity: 0.72;
  }
`

export const Text = styled.span`
  display: grid;
  flex: 1;
  align-content: space-between;
  gap: 8px;
  min-width: 0;
  padding: 10px 11px 11px;
`

export const Name = styled.span`
  display: flex;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.bold};
  line-height: 1.25;
  color: ${palette.ink};

  > span:first-child {
    margin-top: 1px;
  }

  > span:last-child {
    min-width: 0;
    overflow-wrap: anywhere;
    ${clampLines(2)};
  }
`

export const Foot = styled.span`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
`

export const Price = styled.span`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.bold};
  color: ${palette.ink};
  font-variant-numeric: tabular-nums;
`

export const PlusPill = styled.span`
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  color: ${brandVar.onPrimary};
  background: ${brandVar.primary};
  border-radius: ${radii.full};
  box-shadow: 0 2px 6px rgba(255, 159, 28, 0.3);

  svg {
    width: 14px;
    height: 14px;
  }
`
