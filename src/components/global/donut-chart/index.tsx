import { useState } from 'react'

import {
  Center,
  CenterLabel,
  CenterValue,
  Dot,
  Legend,
  LegendItem,
  LegendLabel,
  LegendMeta,
  LegendValue,
  Ring,
  Wrap,
} from './styled'

export interface DonutSlice {
  id: string
  label: string
  value: number
  display?: string
  color?: string
}

const SLICE_COLORS = [
  '#FF9F1C',
  '#0F1730',
  '#3FAE6A',
  '#3B82F6',
  '#D9441A',
  '#8B5CF6',
  '#6E7690',
]

export interface DonutChartProps {
  label: string
  slices: ReadonlyArray<DonutSlice>
  centerLabel: string
  formatTotal?: (total: number) => string
  size?: number
}

const RADIUS = 42
const CIRC = 2 * Math.PI * RADIUS

/** Crisp SVG ring breakdown chart with interactive slice highlight and aligned legend. */
export function DonutChart({
  label,
  slices,
  centerLabel,
  formatTotal = (n) => n.toLocaleString('en-IN'),
  size = 148,
}: DonutChartProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const visible = slices.filter((s) => s.value > 0)
  const total = visible.reduce((sum, s) => sum + s.value, 0)
  const active = activeId ? visible.find((s) => s.id === activeId) : null

  const segments = visible.reduce<
    Array<DonutSlice & { color: string; dash: number; offset: number; pct: number }>
  >((acc, slice, index) => {
    const prevOffset = acc.length > 0 ? acc[acc.length - 1].offset - acc[acc.length - 1].dash : 0
    const share = total > 0 ? slice.value / total : 0
    const dash = share * CIRC
    acc.push({
      ...slice,
      color: slice.color ?? SLICE_COLORS[index % SLICE_COLORS.length],
      dash,
      offset: prevOffset,
      pct: Math.round(share * 100),
    })
    return acc
  }, [])

  return (
    <Wrap>
      <Ring $size={size} role="img" aria-label={label} onMouseLeave={() => setActiveId(null)}>
        <svg viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="#F5E7CE"
            strokeWidth="12"
          />
          {segments.map((seg) => {
            const dimmed = activeId !== null && activeId !== seg.id
            return (
              <circle
                key={seg.id}
                cx="50"
                cy="50"
                r={RADIUS}
                fill="none"
                stroke={seg.color}
                strokeWidth={activeId === seg.id ? 14 : 12}
                strokeDasharray={`${Math.max(seg.dash - 1.5, 0)} ${CIRC}`}
                strokeDashoffset={seg.offset}
                transform="rotate(-90 50 50)"
                opacity={dimmed ? 0.32 : 1}
                style={{ transition: 'stroke-width 150ms ease, opacity 150ms ease', cursor: 'pointer' }}
                onMouseEnter={() => setActiveId(seg.id)}
                onClick={() => setActiveId(activeId === seg.id ? null : seg.id)}
              />
            )
          })}
        </svg>
        <Center>
          <CenterValue>{active ? (active.display ?? formatTotal(active.value)) : formatTotal(total)}</CenterValue>
          <CenterLabel>{active ? active.label : centerLabel}</CenterLabel>
        </Center>
      </Ring>

      <Legend onMouseLeave={() => setActiveId(null)}>
        {segments.map((seg) => (
          <LegendItem
            key={seg.id}
            $dim={activeId !== null && activeId !== seg.id}
            onMouseEnter={() => setActiveId(seg.id)}
            onClick={() => setActiveId(activeId === seg.id ? null : seg.id)}
          >
            <Dot $color={seg.color} aria-hidden />
            <LegendLabel>{seg.label}</LegendLabel>
            <LegendValue>{seg.display ?? seg.value.toLocaleString('en-IN')}</LegendValue>
            <LegendMeta>{seg.pct}%</LegendMeta>
          </LegendItem>
        ))}
      </Legend>
    </Wrap>
  )
}
