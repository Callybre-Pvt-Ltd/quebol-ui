import { useId } from 'react'
import { useTranslation } from 'react-i18next'

import { buildSmoothPath, tickVisible, useColumnChart } from './helper'
import type { ChartPoint } from './helper'
import {
  AvgLine,
  Axis,
  Bar,
  Column,
  Columns,
  Details,
  Grid,
  Plot,
  Scale,
  Summary,
  SummaryItem,
  SvgLayer,
  Tick,
  Ticks,
  Tip,
  TipMeta,
  Wrap,
} from './styled'

export type { ChartPoint }

export interface ColumnChartProps {
  label: string
  valueLabel: string
  points: ReadonlyArray<ChartPoint>
  format: (value: number) => string
  /** Shorter format for the axis. */
  formatAxis?: (value: number) => string
  height?: number
  variant?: 'bar' | 'area'
  color?: string
  showAverage?: boolean
  showSummary?: boolean
}

const SVG_W = 1000
const SVG_H = 300
const PAD_TOP = 16
const PAD_BOTTOM = 4

/** One measure over time as a polished gradient bar or smooth area chart. */
export function ColumnChart({
  label,
  valueLabel,
  points,
  format,
  formatAxis = format,
  height = 220,
  variant = 'bar',
  color,
  showAverage = true,
  showSummary = true,
}: ColumnChartProps) {
  const { t } = useTranslation('common')
  const gradientId = useId().replace(/:/g, '')
  const { active, setActive, top, max, total, average, peakIndex } = useColumnChart(points)
  const picked = active === null ? null : points[active]
  const peakPoint = peakIndex >= 0 ? points[peakIndex] : null

  const avgShare = max > 0 ? Math.min(1, average / top) : 0
  const plotH = SVG_H - PAD_TOP - PAD_BOTTOM
  const coords = points.map((point, index) => {
    const x = points.length <= 1 ? SVG_W / 2 : ((index + 0.5) / points.length) * SVG_W
    const y = PAD_TOP + (1 - Math.max(0, point.value) / top) * plotH
    return { x, y }
  })
  const linePath = buildSmoothPath(coords, PAD_TOP, PAD_TOP + plotH)
  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(2)} ${(PAD_TOP + plotH).toFixed(2)} L ${coords[0].x.toFixed(2)} ${(PAD_TOP + plotH).toFixed(2)} Z`
      : ''

  const accent = color ?? 'var(--chart-accent, #FF9F1C)'
  const activeDelta =
    picked && average > 0 ? Math.round(((picked.value - average) / average) * 100) : null

  return (
    <Wrap>
      {showSummary && max > 0 && (
        <Summary>
          <SummaryItem>
            <span>Total</span>
            <strong>{formatAxis(total)}</strong>
          </SummaryItem>
          <SummaryItem>
            <span>Avg</span>
            <strong>{formatAxis(Math.round(average))}</strong>
          </SummaryItem>
          {peakPoint && (
            <SummaryItem $accent>
              <span>Peak ({peakPoint.tick})</span>
              <strong>{formatAxis(peakPoint.value)}</strong>
            </SummaryItem>
          )}
        </Summary>
      )}

      <Plot $height={height} role="img" aria-label={label}>
        <Scale aria-hidden>
          <span>{formatAxis(top)}</span>
          <span>{formatAxis(top / 2)}</span>
          <span>{formatAxis(0)}</span>
        </Scale>
        <Axis onMouseLeave={() => setActive(null)}>
          <Grid aria-hidden />
          {showAverage && avgShare > 0.04 && avgShare < 0.96 && (
            <AvgLine aria-hidden $share={avgShare} $color={accent}>
              <span>avg {formatAxis(Math.round(average))}</span>
            </AvgLine>
          )}

          {variant === 'area' ? (
            <SvgLayer
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
                  <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {areaPath && <path d={areaPath} fill={`url(#${gradientId})`} />}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke={accent}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              {active !== null && coords[active] && (
                <line
                  x1={coords[active].x}
                  x2={coords[active].x}
                  y1={PAD_TOP}
                  y2={PAD_TOP + plotH}
                  stroke={accent}
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </SvgLayer>
          ) : null}

          <Columns>
            {points.map((point, index) => {
              const isPeak = index === peakIndex
              const isActive = active === index
              return (
                <Column
                  key={point.key}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => setActive(isActive ? null : index)}
                >
                  {variant === 'bar' ? (
                    <Bar
                      $share={point.value / top}
                      $dim={active !== null && !isActive}
                      $peak={isPeak}
                      $color={accent}
                    />
                  ) : isActive && point.value >= 0 ? (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: `${(Math.max(0, point.value) / top) * 93}%`,
                        width: 11,
                        height: 11,
                        borderRadius: '999px',
                        background: accent,
                        border: '2.5px solid #FFFFFF',
                        boxShadow: '0 2px 8px rgba(15, 23, 48, 0.25)',
                        pointerEvents: 'none',
                      }}
                    />
                  ) : null}
                </Column>
              )
            })}
          </Columns>

          {picked && active !== null && (
            <Tip $at={(active + 0.5) / points.length}>
              <strong>{format(picked.value)}</strong>
              <TipMeta>
                <span>{picked.label}</span>
                {activeDelta !== null && activeDelta !== 0 && (
                  <em>{activeDelta > 0 ? `+${activeDelta}%` : `${activeDelta}%`} vs avg</em>
                )}
              </TipMeta>
            </Tip>
          )}
        </Axis>
      </Plot>

      <Ticks aria-hidden>
        {points.map((point, index) => (
          <Tick key={point.key}>
            {tickVisible(index, points.length, 6) && <span>{point.tick}</span>}
          </Tick>
        ))}
      </Ticks>

      <Details>
        <summary>{t('chart.table')}</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">{label}</th>
              <th scope="col">{valueLabel}</th>
            </tr>
          </thead>
          <tbody>
            {points.map((point) => (
              <tr key={point.key}>
                <td>{point.label}</td>
                <td>{format(point.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Details>
    </Wrap>
  )
}
