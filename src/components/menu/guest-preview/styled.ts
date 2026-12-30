import styled from 'styled-components'

import { focusRing, hideScrollbar, truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing } from '@/styles/theme'

export const Phone = styled.div`
  display: flex;
  flex-direction: column;
  width: min(360px, 100%);
  height: min(640px, 66dvh);
  margin: 0 auto;
  overflow: hidden;
  background: ${palette.canvas};
  border: 6px solid ${palette.ink};
  border-radius: ${radii.xl};
`

export const Venue = styled.p`
  ${truncate};
  flex-shrink: 0;
  padding: ${spacing.md} ${spacing.lg} ${spacing.sm};
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  background: ${palette.white};
`

export const Tabs = styled.div`
  ${hideScrollbar};
  display: flex;
  flex-shrink: 0;
  gap: ${spacing.xs};
  padding: 0 ${spacing.md} ${spacing.sm};
  overflow-x: auto;
  background: ${palette.white};
  border-bottom: 1px solid ${palette.line};
`

export const Tab = styled.button<{ $active: boolean }>`
  ${focusRing};
  flex-shrink: 0;
  min-height: 36px;
  padding: 0 ${spacing.md};
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
  color: ${({ $active }) => ($active ? palette.white : palette.inkSoft)};
  background: ${({ $active }) => ($active ? palette.ink : 'transparent')};
  border-radius: ${radii.full};
`

export const Screen = styled.div`
  ${focusRing};
  display: grid;
  flex: 1;
  align-content: start;
  gap: ${spacing.lg};
  min-height: 0;
  padding: ${spacing.md};
  overflow-y: auto;
`

export const Dishes = styled.section`
  display: grid;
  gap: ${spacing.sm};
  min-width: 0;
`

export const Heading = styled.h3`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.semibold};
`

export const Missing = styled.p`
  margin-top: ${spacing.md};
  font-size: ${fontSizes.label};
  text-align: center;
  color: ${palette.inkSoft};
`
