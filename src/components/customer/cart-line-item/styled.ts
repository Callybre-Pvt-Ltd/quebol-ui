import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, spacing, tones } from '@/styles/theme'

export const Line = styled.li<{ $problem: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 6px;
  min-width: 0;
  padding: ${spacing.md};
  background: ${({ $problem }) => ($problem ? tones.warning.bg : 'transparent')};

  &:not(:last-child) {
    border-bottom: 1px solid ${palette.line};
  }

  ${({ theme }) => theme.media.md} {
    padding: ${spacing.lg};
  }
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
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
  line-height: 1.35;
  color: ${palette.ink};
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.body};
  }
`

export const Price = styled.span`
  flex-shrink: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.bold};
  color: ${palette.ink};
  font-variant-numeric: tabular-nums;
`

export const Options = styled.p`
  margin: 0;
  padding-left: 24px;
  font-size: ${fontSizes.labelSm};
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
  padding-left: 24px;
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
