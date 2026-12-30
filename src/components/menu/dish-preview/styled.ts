import styled, { css } from 'styled-components'

import type { BrandPalette } from '@/utils/theme/brand-palette'
import { brandCssVars } from '@/utils/theme/brand-palette'

export const Frame = styled.div<{ $brand: BrandPalette }>`
  min-width: 0;

  ${({ $brand }) =>
    css`
      ${Object.entries(brandCssVars($brand))
        .map(([key, value]) => `${key}: ${value};`)
        .join('\n')}
    `}
`
