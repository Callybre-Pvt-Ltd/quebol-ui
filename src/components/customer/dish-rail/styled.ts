import styled from 'styled-components'

import { clampLines, focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'

export const Section = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  min-width: 0;
`

export const Title = styled.h2`
  font-size: ${fontSizes.h2};
  font-weight: ${fontWeights.bold};
  letter-spacing: -0.025em;
`

export const Rail = styled.div`
  display: flex;
  gap: ${spacing.md};
  margin-inline: calc(-1 * var(--guest-gutter, 0px));
  padding: 2px var(--guest-gutter, 0px) ${spacing.xs};
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding-inline: var(--guest-gutter, 0px);
  ${hideScrollbar};

  ${({ theme }) => theme.media.lg} {
    margin-inline: 0;
    padding-inline: 0;
  }
`

export const Tile = styled.button`
  display: grid;
  flex: 0 0 min(172px, 44vw);
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: ${spacing.sm};
  min-width: 0;
  text-align: left;
  scroll-snap-align: start;
  transition: transform ${transitions.fast};
  ${focusRing};

  &:active {
    transform: scale(0.98);
  }
`

export const Photo = styled.img`
  width: 100%;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  background: ${palette.canvasAlt};
  border-radius: ${radii.lg};
`

export const PhotoFallback = styled.span`
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 5 / 4;
  font-size: ${fontSizes.section};
  font-weight: ${fontWeights.bold};
  color: ${palette.lineStrong};
  background: ${palette.canvasAlt};
  border-radius: ${radii.lg};
`

export const Text = styled.span`
  display: grid;
  gap: 2px;
  min-width: 0;
`

export const Name = styled.span`
  display: flex;
  align-items: flex-start;
  gap: 6px;
  min-width: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  line-height: 1.3;

  > span:first-child {
    margin-top: 3px;
  }

  > span:last-child {
    min-width: 0;
    overflow-wrap: anywhere;
    ${clampLines(2)};
  }
`

export const Price = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  font-variant-numeric: tabular-nums;
`
