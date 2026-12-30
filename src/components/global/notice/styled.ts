import styled from 'styled-components'

import { fontSizes, fontWeights, radii, spacing, tones } from '@/styles/theme'

export const Wrap = styled.div<{ $tone: 'info' | 'success' | 'warning' | 'danger' }>`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: ${spacing.sm} ${spacing.md};
  min-width: 0;
  padding: ${spacing.md} ${spacing.lg};
  font-size: ${fontSizes.bodySm};
  color: ${({ $tone }) => tones[$tone].fg};
  background: ${({ $tone }) => tones[$tone].bg};
  border: 1px solid ${({ $tone }) => tones[$tone].border};
  border-radius: ${radii.md};

  > svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    margin-top: 2px;
  }
`

export const Copy = styled.div`
  flex: 1 1 200px;
  min-width: 0;
  overflow-wrap: anywhere;
`

export const Title = styled.strong`
  display: block;
  font-weight: ${fontWeights.semibold};
`

export const Action = styled.div`
  flex-shrink: 0;
`
