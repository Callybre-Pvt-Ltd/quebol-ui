import styled, { css } from 'styled-components'

import type { BrandPalette } from '@/utils/theme/brand-palette'
import { brandCssVars } from '@/utils/theme/brand-palette'
import { layout, palette, spacing } from '@/styles/theme'

export const Shell = styled.div<{ $brand?: BrandPalette }>`
  --guest-gutter: 14px;
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: ${layout.maxWidth};
  min-width: 0;
  min-height: 100dvh;
  margin: 0 auto;
  color: ${palette.ink};
  background: ${palette.cream};

  ${({ theme }) => theme.media.md} {
    --guest-gutter: ${spacing['2xl']};
  }

  ${({ theme }) => theme.media.xl} {
    --guest-gutter: ${spacing['3xl']};
  }

  ${({ $brand }) =>
    $brand &&
    css`
      ${Object.entries(brandCssVars($brand))
        .map(([key, value]) => `${key}: ${value};`)
        .join('\n')}
    `}
`

export const Centered = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 520px);
  align-content: center;
  justify-content: center;
  min-width: 0;
  padding: ${spacing['3xl']} var(--guest-gutter);
`

export const LoadingGrid = styled.div`
  display: grid;
  gap: ${spacing.md};
  width: 100%;
  padding: ${spacing.lg} var(--guest-gutter);
`

export const LoadingRows = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
  margin-top: ${spacing.lg};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`
