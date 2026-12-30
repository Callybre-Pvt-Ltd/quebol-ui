import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, shadows, spacing, zIndex } from '@/styles/theme'

export const Wrap = styled.aside`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: ${zIndex.modal};
  display: flex;
  justify-content: center;
  min-width: 0;
  padding: ${spacing.md};
  padding-bottom: calc(${spacing.md} + env(safe-area-inset-bottom, 0px));
  pointer-events: none;

  ${({ theme }) => theme.media.md} {
    justify-content: flex-start;
    padding: ${spacing.xl};
  }
`

export const Card = styled.div`
  display: grid;
  gap: ${spacing.md};
  width: min(460px, 100%);
  min-width: 0;
  padding: ${spacing.lg};
  pointer-events: auto;
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
  box-shadow: ${shadows.lg};

  ${({ theme }) => theme.media.sm} {
    padding: ${spacing.xl};
  }
`

export const Title = styled.h2`
  font-size: ${fontSizes.h3};
  font-weight: ${fontWeights.semibold};
  color: ${palette.ink};
`

export const Body = styled.p`
  font-size: ${fontSizes.label};
  line-height: 1.55;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Actions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${spacing.sm};
  min-width: 0;
`

export const More = styled(Link)`
  ${focusRing};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${palette.ink};
  text-decoration: underline;
  text-decoration-color: ${palette.lineStrong};
  text-underline-offset: 3px;
  border-radius: ${radii.xs};
`
