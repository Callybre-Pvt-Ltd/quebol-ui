import styled, { css, keyframes } from 'styled-components'

import { breakpoints, palette, radii, shadows } from '@/styles/theme'

const settle = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
`

const phoneFrame = css`
  width: min(280px, 100%);
  margin-inline: auto;
  border: 6px solid ${palette.ink};
  border-radius: 34px;
`

export const Frame = styled.div<{
  $device: 'screen' | 'phone'
  $swapsToPhone: boolean
  $reveal: boolean
}>`
  min-width: 0;
  overflow: hidden;
  background: ${palette.white};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.lg};
  box-shadow: ${shadows.md};

  ${({ $device }) => $device === 'phone' && phoneFrame};

  ${({ $swapsToPhone }) =>
    $swapsToPhone &&
    css`
      @media (max-width: ${breakpoints.md - 1}px) {
        ${phoneFrame};
      }
    `}

  ${({ $reveal }) =>
    $reveal &&
    css`
      @supports (animation-timeline: view()) {
        @media (prefers-reduced-motion: no-preference) {
          animation: ${settle} linear both;
          animation-timeline: view();
          animation-range: entry 0% entry 35%;
        }
      }
    `}
`

export const Image = styled.img`
  display: block;
  width: 100%;
  height: auto;
`
