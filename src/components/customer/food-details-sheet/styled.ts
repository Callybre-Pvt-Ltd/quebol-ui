import styled, { css } from 'styled-components'

import { visuallyHidden } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Content = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};
`

export const Cover = styled.img`
  width: 100%;
  aspect-ratio: 16 / 10;
  max-height: 38vh;
  object-fit: cover;
  background: ${palette.canvas};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
`

export const Facts = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px ${spacing.sm};
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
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
  gap: ${spacing.sm};
  min-width: 0;
  margin: 0;
  padding: ${spacing.md};
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
`

export const Legend = styled.legend`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 2px ${spacing.md};
  float: left;
  width: 100%;
  margin: 0;
  padding: 0 0 2px;
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.bold};
  color: ${palette.ink};
`

export const Rule = styled.span`
  padding: 1px 8px;
  font-size: ${fontSizes.micro};
  font-weight: ${fontWeights.semibold};
  color: ${palette.inkSoft};
  background: ${palette.white};
  border: 1px solid ${palette.line};
  border-radius: ${radii.full};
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
  gap: 6px;
`

export const Option = styled.label<{ $selected: boolean; $off: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
  min-height: 46px;
  padding: ${spacing.sm} ${spacing.md};
  font-size: ${fontSizes.bodySm};
  font-weight: ${({ $selected }) => ($selected ? fontWeights.semibold : fontWeights.regular)};
  color: ${({ $off, $selected }) => ($off && !$selected ? palette.inkMuted : palette.ink)};
  background: ${({ $selected }) => ($selected ? brandVar.surfaceTint : palette.white)};
  border: 1.5px solid ${({ $selected }) => ($selected ? brandVar.primary : palette.line)};
  border-radius: ${radii.md};
  cursor: ${({ $off }) => ($off ? 'not-allowed' : 'pointer')};
  transition:
    background ${transitions.fast},
    border-color ${transitions.fast};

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
  width: 18px;
  height: 18px;
  border: 1.5px solid ${palette.inkMuted};
  border-radius: ${({ $round }) => ($round ? radii.full : radii.xs)};

  ${({ $on }) =>
    $on &&
    css`
      background: ${brandVar.primary};
      border-color: ${brandVar.primary};
      box-shadow: inset 0 0 0 3px ${palette.white};
    `}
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
