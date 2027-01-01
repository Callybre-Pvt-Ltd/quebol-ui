import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones } from '@/styles/theme'

export const Line = styled.li<{ $problem: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.lg} 0;
  background: ${({ $problem }) => ($problem ? tones.warning.bg : 'transparent')};
  box-shadow: ${({ $problem }) =>
    $problem ? `-${spacing.md} 0 ${tones.warning.bg}, ${spacing.md} 0 ${tones.warning.bg}` : 'none'};

  &:not(:last-child) {
    border-bottom: 1px solid ${palette.line};
  }
`

export const Photo = styled.img`
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  object-fit: cover;
  background: ${palette.canvasAlt};
  border-radius: ${radii.md};
`

export const Body = styled.div`
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 1fr);
  gap: 4px;
  min-width: 0;
`

export const Head = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.sm};
  min-width: 0;

  > span:first-child {
    margin-top: 3px;
  }
`

export const Name = styled.h3`
  flex: 1;
  min-width: 0;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  line-height: 1.35;
  overflow-wrap: anywhere;
`

export const Price = styled.span`
  flex-shrink: 0;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  font-variant-numeric: tabular-nums;
`

export const Options = styled.p`
  font-size: ${fontSizes.label};
  line-height: 1.45;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm} ${spacing.md};
  min-width: 0;
  padding-top: 4px;
`

export const Actions = styled.div`
  display: flex;
  gap: ${spacing.md};
`

export const TextButton = styled.button`
  min-height: 32px;
  padding: 0;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.semibold};
  color: ${palette.inkSoft};
  text-decoration: underline;
  text-decoration-color: ${palette.lineStrong};
  text-underline-offset: 3px;
  background: none;
  ${focusRing};

  @media (hover: hover) {
    &:hover {
      color: ${palette.ink};
    }
  }
`

export const Problem = styled.p`
  flex: 1 1 140px;
  min-width: 0;
  margin: 0;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${tones.warning.fg};
`
