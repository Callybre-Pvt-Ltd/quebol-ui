import styled from 'styled-components'

import { palette, radii, spacing } from '@/styles/theme'

export const Wrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.lg};
  min-width: 0;
`

export const Code = styled.img`
  width: 148px;
  max-width: 100%;
  aspect-ratio: 1;
  padding: ${spacing.sm};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const Actions = styled.div`
  display: grid;
  flex: 1 1 150px;
  justify-items: start;
  gap: ${spacing.sm};
  min-width: 0;
`
