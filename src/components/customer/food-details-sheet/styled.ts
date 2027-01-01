import styled from 'styled-components'

import { visuallyHidden } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};
`

export const Cover = styled.img`
  width: calc(100% + 2 * ${spacing.lg});
  max-width: none;
  max-height: 42vh;
  margin: -${spacing.lg} -${spacing.lg} 0;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: ${palette.canvasAlt};

  ${({ theme }) => theme.media.md} {
    width: calc(100% + 2 * ${spacing.xl});
    margin: -${spacing.xl} -${spacing.xl} 0;
    aspect-ratio: 16 / 9;
  }
`

export const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px ${spacing.sm};
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};

  > span:nth-child(2) {
    margin-left: -2px;
  }
`

export const Desc = styled.p`
  margin: 0;
  font-size: ${fontSizes.bodySm};
  line-height: 1.55;
  color: ${palette.inkSoft};
  overflow-wrap: anywhere;
`

export const Group = styled.fieldset`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  margin: 0;
  padding: ${spacing.lg} 0 0;
  border: 0;
  border-top: 1px solid ${palette.line};
`

export const Legend = styled.legend`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px ${spacing.md};
  float: left;
  width: 100%;
  padding: 0 0 ${spacing.xs};
  font-size: ${fontSizes.h3};
  font-weight: ${fontWeights.semibold};
  letter-spacing: -0.01em;
`

export const Rule = styled.span`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.regular};
  letter-spacing: 0;
  color: ${palette.inkMuted};
`

export const Problem = styled.p`
  margin: 0;
  padding: 6px 10px;
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${tones.danger.fg};
  background: ${tones.danger.bg};
  border: 1px solid ${tones.danger.border};
  border-radius: ${radii.sm};
`

export const Options = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
`

export const Option = styled.label<{ $selected: boolean; $off: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  min-width: 0;
  min-height: 50px;
  padding: ${spacing.sm} 0;
  font-size: ${fontSizes.body};
  font-weight: ${({ $selected }) => ($selected ? fontWeights.semibold : fontWeights.regular)};
  color: ${({ $off, $selected }) => ($off && !$selected ? palette.inkMuted : palette.ink)};
  cursor: ${({ $off }) => ($off ? 'not-allowed' : 'pointer')};

  &:not(:last-child) {
    border-bottom: 1px solid ${palette.line};
  }

  input {
    ${visuallyHidden};
  }

  &:has(input:focus-visible) {
    outline: 2px solid ${brandVar.primary};
    outline-offset: 2px;
  }
`

export const Mark = styled.span<{ $round: boolean; $on: boolean }>`
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  background: ${({ $on }) => ($on ? brandVar.primary : palette.white)};
  border: 1.5px solid ${({ $on }) => ($on ? brandVar.primary : palette.inkMuted)};
  border-radius: ${({ $round }) => ($round ? radii.full : radii.xs)};
  box-shadow: ${({ $on }) => ($on ? `inset 0 0 0 3px ${palette.white}` : 'none')};
  transition:
    background ${transitions.fast},
    box-shadow ${transitions.fast};
`

export const OptionName = styled.span`
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
`

export const OptionPrice = styled.span`
  flex-shrink: 0;
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.semibold};
  color: ${palette.inkSoft};
  font-variant-numeric: tabular-nums;
`

export const FootRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  width: 100%;
  min-width: 0;
`

export const AddSlot = styled.div`
  flex: 1;
  min-width: 0;
`

export const PhotoNote = styled.p`
  margin-top: -${spacing.sm};
  font-size: ${fontSizes.labelSm};
  color: ${palette.inkMuted};

  a {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
`
