import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Stack = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};
`

export const ErrorText = styled.p`
  margin: ${spacing.xs} 0 0;
  font-size: ${fontSizes.label};
  color: ${tones.danger.fg};
`

export const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`

export const TagChip = styled.button<{ $active: boolean }>`
  min-height: 40px;
  padding: 0 ${spacing.md};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  color: ${({ $active }) => ($active ? palette.ink : palette.inkSoft)};
  background: ${({ $active }) => ($active ? brandVar.surfaceTint : palette.white)};
  border: 1px solid ${({ $active }) => ($active ? brandVar.primary : palette.line)};
  border-radius: ${radii.full};
  transition: border-color ${transitions.fast};
  ${focusRing};
`
