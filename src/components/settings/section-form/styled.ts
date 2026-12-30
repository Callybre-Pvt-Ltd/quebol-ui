import styled from 'styled-components'

import { popIn } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing } from '@/styles/theme'

export const Form = styled.form`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Fields = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Pair = styled.div`
  display: grid;
  gap: ${spacing.lg};
  align-items: start;
  min-width: 0;

  > * {
    min-width: 0;
  }

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const Bar = styled.div`
  position: sticky;
  bottom: ${spacing.md};
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm} ${spacing.lg};
  padding: ${spacing.md} ${spacing.lg};
  background: ${palette.white};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.lg};
  box-shadow: ${shadows.md};
  animation: ${popIn} 160ms ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Status = styled.p<{ $error: boolean }>`
  flex: 1 1 160px;
  min-width: 0;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
  color: ${({ $error }) => ($error ? palette.chili : palette.ink)};
`

export const Buttons = styled.div`
  display: flex;
  gap: ${spacing.sm};
`
