import styled from 'styled-components'

import { fontSizes, fontWeights, layout, palette, spacing } from '@/styles/theme'

export const Shell = styled.section<{ $tinted: boolean }>`
  min-width: 0;
  padding-block: 44px;
  scroll-margin-top: 64px;
  background: ${({ $tinted }) => ($tinted ? palette.canvas : 'transparent')};
  outline: none;

  ${({ theme }) => theme.media.md} {
    padding-block: 60px;
  }

  ${({ theme }) => theme.media.lg} {
    padding-block: 72px;
  }
`

export const Container = styled.div`
  width: 100%;
  max-width: 1320px;
  min-width: 0;
  margin-inline: auto;
  padding-inline: ${layout.gutter};
`

export const Head = styled.div`
  display: grid;
  gap: ${spacing.md};
  max-width: 640px;
  margin-bottom: ${spacing['2xl']};

  ${({ theme }) => theme.media.md} {
    margin-bottom: ${spacing['3xl']};
  }
`

export const Title = styled.h2`
  font-size: ${fontSizes.section};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.025em;
  line-height: 1.2;
  color: ${palette.ink};
  text-wrap: balance;
`

export const Lead = styled.p`
  font-size: ${fontSizes.bodyLg};
  line-height: 1.6;
  color: ${palette.inkSoft};
`
