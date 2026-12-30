import styled from 'styled-components'

import { visuallyHidden } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const Options = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
`

export const Option = styled.label<{ $active: boolean }>`
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.md};
  background: ${({ $active }) => ($active ? brandVar.surfaceTint : palette.white)};
  border: 1.5px solid ${({ $active }) => ($active ? brandVar.primary : palette.line)};
  border-radius: ${radii.lg};
  cursor: pointer;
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

  > svg {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    margin-top: 1px;
    color: ${palette.inkSoft};
  }
`

export const Copy = styled.span`
  display: grid;
  min-width: 0;
`

export const Label = styled.span`
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
`

export const Hint = styled.span`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`
