import styled from 'styled-components'

import { fontSizes, fontWeights, radii, tones } from '@/styles/theme'
import type { Tone } from '@/styles/theme'

export const Pill = styled.span<{ $tone: Tone }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 1px 6px;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.medium};
  line-height: 1.45;
  white-space: nowrap;
  color: ${({ $tone }) => tones[$tone].fg};
  background: ${({ $tone }) => tones[$tone].bg};
  border-radius: ${radii.full};

  svg {
    flex-shrink: 0;
    width: 12px;
    height: 12px;
  }

  ${({ theme }) => theme.media.md} {
    gap: 5px;
    padding: 2px 8px;
    font-size: ${fontSizes.labelSm};
    line-height: 1.5;

    svg {
      width: 13px;
      height: 13px;
    }
  }
`

export const Dot = styled.span`
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  background: currentColor;
  border-radius: 50%;
`
