import styled from 'styled-components'

import { controlSurface, focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'
import type { BrandPalette } from '@/utils/theme/brand-palette'

export const Split = styled.div`
  display: grid;
  gap: ${spacing.xl};
  align-items: start;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const Picker = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: ${spacing.md};

  > label {
    flex: 1 1 130px;
    min-width: 0;
  }
`

export const Colour = styled.input`
  ${controlSurface};
  ${focusRing};
  width: 56px;
  height: 44px;
  padding: 4px;
  cursor: pointer;
`

export const Preview = styled.div`
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const Tab = styled.span<{ $brand: BrandPalette }>`
  justify-self: start;
  padding: 6px ${spacing.md};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${({ $brand }) => $brand.accentText};
  background: ${({ $brand }) => $brand.surfaceTint};
  border-radius: ${radii.full};
`

export const Dish = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.md};
  font-size: ${fontSizes.bodySm};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};

  strong {
    display: block;
    font-weight: ${fontWeights.medium};
  }
`

export const Add = styled.span<{ $brand: BrandPalette }>`
  padding: ${spacing.sm} ${spacing.lg};
  font-weight: ${fontWeights.semibold};
  color: ${({ $brand }) => $brand.onPrimary};
  background: ${({ $brand }) => $brand.primary};
  border-radius: ${radii.sm};
`

export const Contrast = styled.p<{ $weak: boolean }>`
  font-size: ${fontSizes.label};
  color: ${({ $weak }) => ($weak ? palette.chili : palette.inkSoft)};
`
