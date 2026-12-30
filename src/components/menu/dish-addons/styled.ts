import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, spacing, tones } from '@/styles/theme'

export const Wrap = styled.div`
  display: grid;
  justify-items: start;
  gap: ${spacing.lg};
  min-width: 0;

  > * {
    min-width: 0;
  }
`

export const Group = styled.section`
  display: grid;
  gap: ${spacing.md};
  width: 100%;
  min-width: 0;
  padding: ${spacing.md};
  background: ${palette.cream};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};

  > button {
    justify-self: start;
  }

  ${({ theme }) => theme.media.md} {
    padding: ${spacing.lg};
  }
`

export const GroupHead = styled.div`
  display: grid;
  align-items: start;
  gap: ${spacing.md};

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: minmax(0, 1fr) 200px;
  }
`

export const Limits = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  gap: ${spacing.sm};
`

export const Rule = styled.p`
  font-size: ${fontSizes.label};
  color: ${palette.inkSoft};
`

export const Loose = styled.div`
  display: grid;
  gap: ${spacing.sm};
  width: 100%;
`

export const LooseTitle = styled.h4`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.medium};
`

export const ErrorText = styled.p`
  font-size: ${fontSizes.labelSm};
  font-weight: ${fontWeights.medium};
  color: ${tones.danger.fg};
`
