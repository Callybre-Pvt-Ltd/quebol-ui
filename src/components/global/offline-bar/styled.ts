import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Bar = styled.div<{ $tone: 'offline' | 'synced' }>`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  padding: ${spacing.sm} ${spacing.lg};
  background: ${({ $tone }) => ($tone === 'offline' ? palette.mangoWash : palette.chutneyWash)};
  border-bottom: 1px solid
    ${({ $tone }) => ($tone === 'offline' ? palette.mangoDark : palette.chutney)};
  color: ${palette.ink};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
  }
`

export const Text = styled.span`
  flex: 1;
  min-width: 0;
  line-height: 1.4;
`

export const Count = styled.span`
  flex-shrink: 0;
  padding: 1px ${spacing.sm};
  border-radius: ${radii.full};
  background: ${palette.ink};
  color: ${palette.white};
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.bold};
`

export const Retry = styled.button`
  flex-shrink: 0;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.bold};
  text-decoration: underline;
  color: ${palette.ink};
`
