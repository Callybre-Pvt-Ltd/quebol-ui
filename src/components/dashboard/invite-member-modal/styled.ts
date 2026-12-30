import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Fields = styled.div`
  display: grid;
  gap: ${spacing.lg};
`

export const RoleGrid = styled.div`
  display: grid;
  gap: ${spacing.sm};
`

export const RoleCard = styled.button<{ $active: boolean }>`
  ${focusRing};
  display: grid;
  gap: 2px;
  padding: ${spacing.md} ${spacing.lg};
  text-align: left;
  background: ${({ $active }) => ($active ? palette.cream : palette.white)};
  border: 1px solid ${({ $active }) => ($active ? brandVar.primary : palette.line)};
  border-radius: ${radii.md};
  transition: border-color ${transitions.fast};
`

export const RoleName = styled.span`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
`

export const RoleHint = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`
