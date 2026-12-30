import { css, keyframes } from 'styled-components'

import { palette, radii, transitions } from '@/styles/theme'
import { brandVar } from '@/utils/theme/brand-palette'

export const neoSurface = (background: string = palette.white) => css`
  background: ${background};
  border: 1px solid ${palette.line};
  border-radius: ${radii.lg};
`

export const neoPressable = css`
  transition:
    transform ${transitions.fast},
    background ${transitions.fast},
    border-color ${transitions.fast},
    color ${transitions.fast};
  &:active:not(:disabled) {
    transform: scale(0.98);
  }
  &:disabled {
    cursor: not-allowed;
  }
  @media (prefers-reduced-motion: reduce) {
    &:active:not(:disabled) {
      transform: none;
    }
  }
`

export const focusRing = css`
  outline: none;
  &:focus-visible {
    outline: 2px solid ${brandVar.primary};
    outline-offset: 2px;
  }
`

export const hideScrollbar = css`
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`

export const slideUp = keyframes`
  from { transform: translateY(100%); }
  to   { transform: translateY(0); }
`

export const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`

/**
 * Card grid whose column count follows the space it actually has.
 *
 * A bare `minmax(320px, 1fr)` keeps a 320px track even inside a 290px column, so
 * the cards run past the right edge on a small phone. Wrapping the floor in
 * `min()` lets the track collapse to the container instead, and `auto-fill` then
 * derives the column count from real width rather than a viewport breakpoint
 * that knows nothing about the dashboard sidebar.
 */
export const cardGrid = (min: string) => css`
  display: grid;
  align-items: start;
  grid-template-columns: repeat(auto-fill, minmax(min(${min}, 100%), 1fr));
`

export const truncate = css`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const clampLines = (lines: number) => css`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${lines};
  overflow: hidden;
`

export const visuallyHidden = css`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`

export const popIn = keyframes`
  from { opacity: 0; transform: translateY(4px) scale(0.985); }
  to { opacity: 1; transform: none; }
`

export const controlSurface = css`
  background: ${palette.white};
  border: 1px solid ${palette.lineStrong};
  border-radius: ${radii.md};
  color: ${palette.ink};
  transition:
    border-color ${transitions.fast},
    box-shadow ${transitions.fast};

  @media (hover: hover) {
    &:hover:not(:disabled) {
      border-color: ${palette.inkMuted};
    }
  }
`
