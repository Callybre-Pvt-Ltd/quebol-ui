import styled from 'styled-components'

import { focusRing, hideScrollbar, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Wrap = styled.section`
  min-width: 0;
`

export const Rail = styled.div`
  display: flex;
  gap: ${spacing.sm};
  margin-inline: calc(-1 * var(--guest-gutter, 0px));
  padding: 2px var(--guest-gutter, 0px) 4px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-padding-inline: var(--guest-gutter, 0px);
  ${hideScrollbar};

  ${({ theme }) => theme.media.lg} {
    margin-inline: 0;
    padding-inline: 0;
  }
`

export const Offer = styled.button`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: ${spacing.md};
  max-width: min(300px, 82vw);
  min-width: 0;
  min-height: 56px;
  padding: ${spacing.sm} ${spacing.lg};
  text-align: left;
  background: ${brandVar.surfaceTint};
  border: 1px dashed ${brandVar.border};
  border-radius: ${radii.sm};
  scroll-snap-align: start;
  transition: transform ${transitions.fast};
  ${focusRing};

  &:active {
    transform: scale(0.98);
  }
`

export const Icon = styled.span`
  display: inline-flex;
  flex-shrink: 0;
  color: ${brandVar.accentText};
`

export const Text = styled.span`
  display: grid;
  min-width: 0;
`

export const Headline = styled.span`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  ${truncate};
`

export const Meta = styled.span`
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};
  ${truncate};
`

export const Details = styled.div`
  display: grid;
  gap: ${spacing.md};
  font-size: ${fontSizes.bodySm};
  line-height: 1.55;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;

  p {
    margin: 0;
  }
`

export const Title = styled.p`
  font-size: ${fontSizes.h2};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const Terms = styled.h3`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const RuleList = styled.ul`
  margin: ${spacing.xs} 0 0;
  padding-left: ${spacing.xl};
`
