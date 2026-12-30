import styled from 'styled-components'

import { truncate } from '@/styles/mixins'
import { fontSizes, fontWeights, palette, radii, spacing, tones } from '@/styles/theme'

export const Steps = styled.div`
  display: grid;
  gap: ${spacing.lg};
  min-width: 0;
`

export const FileList = styled.ul`
  display: grid;
  gap: ${spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const FileRow = styled.li`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  min-width: 0;
  padding: ${spacing.sm};
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
`

export const Thumb = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  overflow: hidden;
  color: ${palette.inkSoft};
  background: ${palette.cream};
  border-radius: ${radii.sm};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  svg {
    width: 20px;
    height: 20px;
    stroke-width: 1.5;
  }
`

export const Copy = styled.div`
  flex: 1;
  min-width: 0;
`

export const FileName = styled.p`
  ${truncate};
  font-size: ${fontSizes.bodySm};
  font-weight: ${fontWeights.medium};
`

export const FileNote = styled.p<{ $problem: boolean }>`
  font-size: ${fontSizes.label};
  color: ${({ $problem }) => ($problem ? tones.danger.fg : palette.inkMuted)};
`

export const Foot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
`
