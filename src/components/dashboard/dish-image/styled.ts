import styled from 'styled-components'

import { visuallyHidden } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, tones } from '@/styles/theme'

export const Row = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Preview = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 88px;
  height: 88px;
  overflow: hidden;
  color: ${palette.inkMuted};
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};

  svg {
    width: 22px;
    height: 22px;
    stroke-width: 1.5;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Hint = styled.p`
  flex: 1 1 100%;
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkMuted};
`

export const ErrorText = styled.p`
  flex: 1 1 100%;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${tones.danger.fg};
`

export const HiddenInput = styled.input`
  ${visuallyHidden};
`

export const PickLabel = styled.label`
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 ${spacing.md};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.semibold};
  background: ${palette.white};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.md};
  cursor: pointer;

  ${({ theme }) => theme.media.md} {
    min-height: 34px;
  }

  @media (hover: hover) {
    &:hover {
      background: ${palette.cream};
      border-color: ${palette.inkMuted};
    }
  }

  ${HiddenInput}:focus-visible + & {
    box-shadow: ${shadows.focusRing};
  }
`
