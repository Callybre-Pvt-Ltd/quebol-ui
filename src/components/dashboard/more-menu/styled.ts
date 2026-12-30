import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  padding-bottom: ${spacing.sm};
`

export const Item = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  width: 100%;
  min-height: 42px;
  padding: 0 ${spacing.md};
  border-radius: ${radii.md};
  text-align: left;
  background: ${({ $active }) => ($active ? brandVar.surfaceTint : 'transparent')};
  color: ${palette.ink};

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: ${({ $active }) => ($active ? brandVar.accentText : palette.inkSoft)};
  }

  &:active {
    background: ${palette.canvas};
  }
`

export const Label = styled.span`
  flex: 1;
  min-width: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
`

export const Badge = styled.span`
  flex-shrink: 0;
  min-width: 22px;
  padding: 2px ${spacing.sm};
  border-radius: ${radii.full};
  background: ${brandVar.primary};
  color: ${brandVar.onPrimary};
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  text-align: center;
`

export const Switcher = styled.div`
  display: grid;
  gap: ${spacing.xs};
  padding: 0 0 ${spacing.sm};
  border-bottom: 1px solid ${palette.line};
  margin-bottom: ${spacing.sm};
`

