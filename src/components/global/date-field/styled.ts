import styled from 'styled-components'

import { fontFamily, fontSizes, fontWeights, palette, radii } from '@/styles/theme'

export const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;

  .ant-picker {
    width: 100%;
    min-width: 0;
    min-height: 48px;
    padding: 12px 14px;
    background: ${palette.white};
    border: 1px solid ${palette.line};
    border-radius: ${radii.md};
    font-family: ${fontFamily.body};
  }

  .ant-picker input {
    font-family: ${fontFamily.body};
    font-size: ${fontSizes.body};
    font-weight: ${fontWeights.medium};
    color: ${palette.ink};
  }
`

export const Label = styled.span`
  font-size: ${fontSizes.label};
  font-weight: ${fontWeights.bold};
  color: ${palette.inkSoft};
`

export const Skeleton = styled.div`
  width: 100%;
  min-width: 0;
  min-height: 48px;
  border: 1px solid ${palette.line};
  border-radius: ${radii.md};
  background: ${palette.white};
`
