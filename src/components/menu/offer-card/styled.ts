import styled from 'styled-components'

import { focusRing, neoSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Card = styled.article`
  ${neoSurface()};
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.lg};

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }
`

export const Icon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: ${palette.inkSoft};
  background: ${palette.cream};
  border-radius: ${radii.md};

  svg {
    stroke-width: 1.75;
  }
`

export const Copy = styled.div`
  display: grid;
  gap: ${spacing.xs};
  min-width: 0;
`

export const Title = styled.button`
  ${focusRing};
  justify-self: start;
  max-width: 100%;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  text-align: left;
  overflow-wrap: anywhere;
`

export const Sentence = styled.p`
  font-size: ${fontSizes.bodySm};
  color: ${palette.inkSoft};
`

export const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.xs} ${spacing.md};
  font-size: ${fontSizes.label};
  color: ${palette.inkMuted};
`

export const Code = styled.strong`
  padding: 2px ${spacing.sm};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  background: ${palette.canvas};
  border-radius: ${radii.xs};
  overflow-wrap: anywhere;
`

export const Tools = styled.div`
  display: flex;
  grid-column: 1 / -1;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};

  ${({ theme }) => theme.media.sm} {
    grid-column: auto;
  }
`
