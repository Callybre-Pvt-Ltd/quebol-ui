import styled from 'styled-components'

export const Board = styled.div<{ $height: number }>`
  position: relative;
  width: 100%;
  min-width: 0;
  height: ${({ $height }) => `${$height}px`};
`

export const Cell = styled.div.attrs<{ $x: number; $y: number; $width: number | null }>(
  ({ $x, $y, $width }) => ({
    style: {
      width: $width === null ? '100%' : `${$width}px`,
      transform: `translate3d(${$x}px, ${$y}px, 0)`,
      visibility: $width === null ? 'hidden' : 'visible',
    },
  }),
)`
  position: absolute;
  top: 0;
  left: 0;
  transition: transform 260ms cubic-bezier(0.22, 1, 0.36, 1);

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`
