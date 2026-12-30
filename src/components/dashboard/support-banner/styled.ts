import styled from 'styled-components'

import { fontSizes, fontWeights, palette, spacing } from '@/styles/theme'

export const Bar = styled.div`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm} ${spacing.md};
  padding: ${spacing.sm} ${spacing.lg};
  color: ${palette.white};
  background: ${palette.ink};
  border-top: 3px solid ${palette.mango};

  > svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: ${palette.mango};
  }
`

export const Copy = styled.div`
  flex: 1 1 180px;
  display: grid;
  min-width: 0;
  font-size: ${fontSizes.labelSm};
  overflow-wrap: anywhere;

  strong {
    font-size: ${fontSizes.bodySm};
    font-weight: ${fontWeights.semibold};
  }
`
