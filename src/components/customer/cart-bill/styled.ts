import styled from 'styled-components'

import { focusRing } from '@/styles/mixins'
import { fontSizes, fontWeights, spacing, tones, transitions } from '@/styles/theme'

export const Wrap = styled.div<{ $updating: boolean }>`
  display: grid;
  gap: ${spacing.md};
  min-width: 0;
  opacity: ${({ $updating }) => ($updating ? 0.55 : 1)};
  transition: opacity ${transitions.fast};
`

export const Wait = styled.div`
  display: grid;
  gap: ${spacing.sm};
`

export const Failed = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  color: ${tones.danger.fg};
`

export const Retry = styled.button`
  min-height: 40px;
  padding: 0;
  font: inherit;
  font-weight: ${fontWeights.semibold};
  color: inherit;
  text-decoration: underline;
  background: none;
  ${focusRing};
`

export const Minimum = styled.p`
  margin: 0;
  font-size: ${fontSizes.label};
  color: ${tones.warning.fg};
`
