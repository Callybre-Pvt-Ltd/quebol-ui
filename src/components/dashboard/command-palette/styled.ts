import styled from 'styled-components'

import { fadeIn, popIn, truncate } from '@/styles/mixins'
import { fontSizes, palette, radii, shadows, spacing } from '@/styles/theme'

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.modal};
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: ${spacing.lg};

  ${({ theme }) => theme.media.md} {
    padding-top: 14vh;
  }
`

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  background: color-mix(in srgb, ${palette.ink} 42%, transparent);
  animation: ${fadeIn} 120ms ease-out;
`

export const Panel = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(580px, 100%);
  max-height: min(480px, 76dvh);
  overflow: hidden;
  background: ${palette.white};
  border-radius: ${radii.lg};
  box-shadow: ${shadows.lg};
  outline: none;
  animation: ${popIn} 140ms ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const Field = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: ${spacing.md};
  padding: 0 ${spacing.lg};
  border-bottom: 1px solid ${palette.line};

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: ${palette.inkMuted};
  }
`

export const Input = styled.input`
  flex: 1;
  min-width: 0;
  height: 52px;
  font-size: ${fontSizes.input};
  background: transparent;
  border: none;
  outline: none;
`

export const List = styled.ul`
  margin: 0;
  padding: ${spacing.sm};
  overflow-y: auto;
  list-style: none;
`

export const Option = styled.li<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  min-width: 0;
  min-height: 42px;
  padding: 0 ${spacing.md};
  font-size: ${fontSizes.bodySm};
  cursor: pointer;
  background: ${({ $active }) => ($active ? palette.canvas : 'transparent')};
  border-radius: ${radii.sm};

  svg {
    flex-shrink: 0;
    width: 17px;
    height: 17px;
    color: ${palette.inkSoft};
    stroke-width: 1.75;
  }
`

export const Label = styled.span`
  ${truncate};
  flex: 1;
`

export const Hint = styled.span`
  flex-shrink: 0;
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkMuted};
`

export const Empty = styled.li`
  padding: ${spacing.xl};
  font-size: ${fontSizes.bodySm};
  text-align: center;
  color: ${palette.inkSoft};
`
