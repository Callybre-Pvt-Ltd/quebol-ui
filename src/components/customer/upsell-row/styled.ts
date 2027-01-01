import styled from 'styled-components'

import { clampLines, focusRing, hideScrollbar } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Wrap = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  min-width: 0;
`

export const Label = styled.h2`
  font-size: ${fontSizes.subheading};
  font-weight: ${fontWeights.bold};
  letter-spacing: -0.02em;
`

export const Rail = styled.div`
  display: flex;
  gap: ${spacing.sm};
  margin-inline: calc(-1 * var(--guest-gutter, 0px));
  padding: 2px var(--guest-gutter, 0px);
  overflow-x: auto;
  scroll-padding-inline: var(--guest-gutter, 0px);
  ${hideScrollbar};

  ${({ theme }) => theme.media.lg} {
    margin-inline: 0;
    padding-inline: 0;
  }
`

export const Suggestion = styled.button`
  display: flex;
  flex: 0 0 min(230px, 70vw);
  align-items: center;
  gap: ${spacing.md};
  min-width: 0;
  min-height: 64px;
  padding: ${spacing.sm} ${spacing.md} ${spacing.sm} ${spacing.sm};
  text-align: left;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
  transition:
    transform ${transitions.fast},
    border-color ${transitions.fast};
  ${focusRing};

  > svg {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    color: ${brandVar.accentText};
  }

  &:active {
    transform: scale(0.98);
  }

  @media (hover: hover) {
    &:hover {
      border-color: ${brandVar.border};
    }
  }
`

export const Thumb = styled.img`
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: ${radii.sm};
`

export const Info = styled.span`
  display: grid;
  flex: 1;
  min-width: 0;
  padding-left: 4px;
`

export const Name = styled.span`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  line-height: 1.35;
  overflow-wrap: anywhere;
  ${clampLines(2)};
`

export const Price = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
  font-variant-numeric: tabular-nums;
`
