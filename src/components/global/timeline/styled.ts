import styled from 'styled-components'

import { fontSizes, palette, spacing, tones } from '@/styles/theme'
import type { Tone } from '@/styles/theme'

export const List = styled.ol`
  display: grid;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const Item = styled.li`
  position: relative;
  display: flex;
  gap: ${spacing.md};
  min-width: 0;
  padding-bottom: ${spacing.lg};

  &:not(:last-child)::before {
    content: '';
    position: absolute;
    top: 28px;
    bottom: 0;
    left: 13px;
    width: 1px;
    background: ${palette.line};
  }

  &:last-child {
    padding-bottom: 0;
  }
`

export const Marker = styled.span<{ $tone: Tone }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: ${({ $tone }) => tones[$tone].fg};
  background: ${({ $tone }) => tones[$tone].bg};
  border-radius: 50%;

  svg {
    width: 14px;
    height: 14px;
  }
`

export const Body = styled.div`
  flex: 1;
  display: grid;
  gap: 2px;
  min-width: 0;
  padding-top: 3px;
  font-size: ${fontSizes.bodySm};
  overflow-wrap: anywhere;
`

export const Title = styled.span`
  color: ${palette.ink};
`

export const Meta = styled.span`
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkMuted};
`
