import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Role = styled.div`
  display: grid;
  gap: 2px;
  min-width: 0;
  padding: ${spacing.lg};
  background: ${palette.cream};
  border-radius: ${radii.md};
`

export const RoleLabel = styled.span`
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkSoft};
`

export const RoleName = styled.span`
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const RoleHint = styled.span`
  font-size: ${fontSizes.bodySm};
  line-height: 1.5;
  color: ${palette.inkSoft};
`
