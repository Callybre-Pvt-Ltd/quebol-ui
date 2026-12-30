import styled from 'styled-components'

import { palette, radii, spacing, tones } from '@/styles/theme'

export const Tick = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-bottom: ${spacing.sm};
  color: ${tones.success.fg};
  background: ${tones.success.bg};
  border-radius: ${radii.full};

  svg {
    width: 22px;
    height: 22px;
  }
`

export const VenueLogo = styled.img`
  width: 56px;
  height: 56px;
  margin-bottom: ${spacing.sm};
  object-fit: cover;
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`
