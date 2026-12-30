import styled, { css } from 'styled-components'

import { controlSurface } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, shadows, spacing, tones } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const FieldWrap = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
`

export const FieldLabel = styled.span`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
`

export const HintText = styled.span`
  font-size: ${fontSizes.labelSm};
  line-height: 1.45;
  color: ${palette.inkMuted};
`

const controlBase = css<{ $error?: boolean }>`
  ${controlSurface};
  width: 100%;
  max-width: 100%;
  min-height: 44px;
  padding: 0 ${spacing.md};
  font-size: ${fontSizes.input};
  outline: none;

  ${({ theme }) => theme.media.md} {
    min-height: 40px;
    font-size: ${fontSizes.bodySm};
  }

  &::placeholder {
    color: ${palette.inkMuted};
  }

  &:focus {
    border-color: ${brandVar.primary};
    box-shadow: ${shadows.focusRing};
  }

  &:disabled {
    background: ${palette.cream};
    color: ${palette.inkMuted};
    cursor: not-allowed;
  }

  ${({ $error }) =>
    $error &&
    css`
      border-color: ${palette.chili};
    `}
`

export const StyledInput = styled.input<{ $error?: boolean }>`
  ${controlBase};
`

export const StyledTextArea = styled.textarea<{ $error?: boolean }>`
  ${controlBase};
  min-height: 92px;
  padding: ${spacing.md};
  line-height: 1.5;
  resize: vertical;
`

export const ErrorText = styled.span`
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${tones.danger.fg};
`
