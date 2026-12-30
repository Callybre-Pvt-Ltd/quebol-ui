import styled from 'styled-components'

import { fontSizes, fontWeights, palette, radii, tones } from '@/styles/theme'

import type { DishKind } from './helper'

const KIND_TONES = {
  normal: tones.neutral,
  golden: tones.warning,
  bomb: tones.danger,
  slow: tones.info,
} satisfies Record<DishKind, unknown>

interface Place {
  $left: number
  $top: number
}

const place = ({ $left, $top }: Place) => ({ style: { left: `${$left}%`, top: `${$top}%` } })

export const Dish = styled.button.attrs<Place & { $kind: DishKind }>(place)<
  Place & { $kind: DishKind }
>`
  position: absolute;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-left: -28px;
  color: ${({ $kind }) => KIND_TONES[$kind].fg};
  touch-action: none;
  background: ${({ $kind }) => ($kind === 'normal' ? palette.white : KIND_TONES[$kind].bg)};
  border: 1px solid ${({ $kind }) => KIND_TONES[$kind].border};
  border-radius: ${radii.full};

  svg {
    width: 26px;
    height: 26px;
    pointer-events: none;
  }
`

export const Pop = styled.span.attrs<Place & { $bad: boolean }>(place)<Place & { $bad: boolean }>`
  position: absolute;
  font-size: ${fontSizes.body};
  font-weight: ${fontWeights.semibold};
  color: ${({ $bad }) => ($bad ? tones.danger.fg : tones.success.fg)};
  pointer-events: none;
  transform: translateX(-50%);
`
