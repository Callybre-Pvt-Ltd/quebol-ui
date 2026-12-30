import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Wrap = styled.div`
  display: grid;
  align-content: start;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Label = styled.span`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
`

export const Frame = styled.div<{ $kind: 'logo' | 'cover' }>`
  display: grid;
  place-items: center;
  width: ${({ $kind }) => ($kind === 'logo' ? '112px' : '100%')};
  height: 112px;
  overflow: hidden;
  color: ${palette.inkMuted};
  background: ${palette.canvas};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const Hint = styled.span<{ $error?: boolean }>`
  font-size: ${fontSizes.labelSm};
  color: ${({ $error }) => ($error ? palette.chili : palette.inkSoft)};
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
`

export const HiddenInput = styled.input`
  display: none;
`
