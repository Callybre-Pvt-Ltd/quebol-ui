import { useMemo, useState } from 'react'

export interface ChartPoint {
  key: string
  /** Full name for the tooltip and the table. */
  label: string
  /** Short name under the axis. */
  tick: string
  value: number
}

const STEPS = [1, 2, 2.5, 5, 10]

/** Rounds the axis top up to a number a person would choose. */
export function axisTop(max: number): number {
  if (max <= 0) return 1
  const power = 10 ** Math.floor(Math.log10(max))
  const step = STEPS.find((candidate) => candidate * power >= max) ?? 10
  return step * power
}

/** Shows at most `limit` evenly spaced names so they never collide. */
export function tickVisible(index: number, count: number, limit: number): boolean {
  if (count <= limit) return true
  return index % Math.ceil(count / limit) === 0
}

export interface PlotCoord {
  x: number
  y: number
}

/** Smooth Catmull-Rom -> cubic Bezier SVG path clamped inside chart bounds. */
export function buildSmoothPath(coords: PlotCoord[], topY: number, bottomY: number): string {
  if (coords.length === 0) return ''
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`
  const clamp = (y: number) => Math.max(topY, Math.min(bottomY, y))
  let d = `M ${coords[0].x.toFixed(2)} ${coords[0].y.toFixed(2)}`
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i - 1] ?? coords[i]
    const p1 = coords[i]
    const p2 = coords[i + 1]
    const p3 = coords[i + 2] ?? p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = clamp(p1.y + (p2.y - p0.y) / 6)
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = clamp(p2.y - (p3.y - p1.y) / 6)
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
  }
  return d
}

export function useColumnChart(points: ReadonlyArray<ChartPoint>) {
  const [active, setActive] = useState<number | null>(null)
  const stats = useMemo(() => {
    const max = points.reduce((best, point) => Math.max(best, point.value), 0)
    const total = points.reduce((sum, point) => sum + point.value, 0)
    const average = points.length > 0 ? total / points.length : 0
    const peakIndex = max > 0 ? points.findIndex((point) => point.value === max) : -1
    return {
      max,
      total,
      average,
      peakIndex,
      top: axisTop(max),
    }
  }, [points])
  return { active, setActive, ...stats }
}
