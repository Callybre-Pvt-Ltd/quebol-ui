import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing, tones } from '@/styles/theme'
import type { Tone } from '@/styles/theme'

export const Wrap = styled.div`
  display: grid;
  align-content: start;
  gap: 4px;
  min-width: 0;
`

export const Label = styled.span`
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  font-size: ${fontSizes.micro};
  color: ${palette.inkSoft};

  svg {
    flex-shrink: 0;
    width: 13px;
    height: 13px;
    stroke-width: 1.75;
  }

  ${({ theme }) => theme.media.md} {
    gap: 6px;
    font-size: ${fontSizes.label};

    svg {
      width: 15px;
      height: 15px;
    }
  }
`

export const Value = styled.strong`
  font-size: 1.0625rem;
  font-weight: ${fontWeights.semibold};
  line-height: 1.2;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;

  ${({ theme }) => theme.media.md} {
    font-size: ${fontSizes.metric};
    line-height: 1.25;
  }
`

export const Foot = styled.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 6px;
  font-size: ${fontSizes.micro};
  color: ${palette.inkMuted};

  ${({ theme }) => theme.media.md} {
    gap: 2px ${spacing.sm};
    font-size: ${fontSizes.labelSm};
  }
`

export const Delta = styled.span<{ $tone: Tone }>`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-weight: ${fontWeights.medium};
  color: ${({ $tone }) => tones[$tone].fg};

  svg {
    width: 14px;
    height: 14px;
  }
`
