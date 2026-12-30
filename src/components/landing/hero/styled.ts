import styled from 'styled-components'

import { fontSizes, fontWeights, layout, palette, spacing } from '@/styles/theme'

export const Shell = styled.section`
  min-width: 0;
  overflow: clip;
  border-bottom: 1px solid ${palette.line};
`

export const Inner = styled.div`
  display: grid;
  gap: ${spacing['2xl']};
  width: 100%;
  max-width: 1320px;
  min-width: 0;
  margin-inline: auto;
  padding: ${spacing['2xl']} ${layout.gutter} 0;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: minmax(0, 4.4fr) minmax(0, 7.6fr);
    align-items: center;
    gap: ${spacing['3xl']};
    padding-block: 44px 56px;
  }
`

export const Copy = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
  max-width: 560px;
`

export const Title = styled.h1`
  font-size: ${fontSizes.hero};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.035em;
  line-height: 1.08;
  color: ${palette.ink};
  text-wrap: balance;
`

export const Lead = styled.p`
  max-width: 44ch;
  font-size: ${fontSizes.bodyLg};
  line-height: 1.55;
  color: ${palette.inkSoft};
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.md};
  margin-top: ${spacing.xs};
`

export const Visual = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.md};
  min-width: 0;
  max-height: 340px;

  ${({ theme }) => theme.media.sm} {
    max-height: 440px;
  }

  ${({ theme }) => theme.media.md} {
    display: block;
    max-height: none;
    padding-bottom: ${spacing['2xl']};
  }

  ${({ theme }) => theme.media.lg} {
    padding-bottom: ${spacing.xl};
  }
`

export const Board = styled.div`
  order: 2;
  min-width: 0;
  padding-top: ${spacing['2xl']};

  ${({ theme }) => theme.media.md} {
    width: calc(100% - 88px);
    margin-left: 88px;
    padding-top: 0;
  }

  ${({ theme }) => theme.media.lg} {
    width: calc(100% - 92px);
    margin-left: 92px;
  }
`

export const Phone = styled.div`
  min-width: 0;

  ${({ theme }) => theme.media.md} {
    position: absolute;
    left: 0;
    bottom: 0;
    width: clamp(160px, 24%, 204px);
    z-index: 1;
  }

  ${({ theme }) => theme.media.lg} {
    bottom: 0;
    width: clamp(156px, 24%, 200px);
  }
`
