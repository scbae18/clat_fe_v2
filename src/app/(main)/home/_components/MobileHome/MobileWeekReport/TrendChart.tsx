'use client'

import { useEffect, useRef, useState } from 'react'
import { colors } from '@/styles/tokens/colors'
import { mobileColors } from '@/styles/tokens/mobile'
import type { WeekReport } from '@/types/home'
import * as styles from './MobileWeekReport.css'

type Trend = WeekReport['trend']
type Key = 'learning_rate' | 'completion_rate'

const WIDTH = 264
const HEIGHT = 200
const LEFT = 40
const TOP = 12
const BOTTOM = 164
const BAND = 46

const SERIES: Array<{ key: Key; name: string; color: string; tone: 'brand' | 'task' }> = [
  { key: 'completion_rate', name: '과제 완료율', color: colors.success500, tone: 'task' },
  { key: 'learning_rate', name: '학습률', color: colors.primary500, tone: 'brand' },
]

/** 눈금이 3~5개가 되도록 범위를 고른다. */
function scaleOf(trend: Trend): number[] {
  const values = trend
    .flatMap((row) => [row.learning_rate, row.completion_rate])
    .filter((value): value is number => value != null)
  if (values.length === 0) return [0, 25, 50, 75, 100]
  const low = Math.min(...values)
  const high = Math.max(...values)
  for (const step of [10, 20, 25]) {
    let min = Math.max(0, Math.floor((low - 5) / step) * step)
    let max = Math.min(100, Math.ceil((high + 5) / step) * step)
    while (max - min < step * 3) {
      if (min > 0) min -= step
      else if (max < 100) max += step
      else break
    }
    const count = (max - min) / step
    if (count <= 4) return Array.from({ length: count + 1 }, (_, index) => min + index * step)
  }
  return [0, 25, 50, 75, 100]
}

export default function TrendChart({ trend }: { trend: Trend }) {
  const [active, setActive] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (active == null) return
    const close = (event: PointerEvent) => {
      if (event.target instanceof Node && ref.current?.contains(event.target)) return
      setActive(null)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [active])

  const ticks = scaleOf(trend)
  const min = ticks[0]
  const max = ticks[ticks.length - 1]
  const last = trend.length - 1
  const firstX = LEFT + 29
  const lastX = WIDTH - BAND / 2
  const step = last > 0 ? (lastX - firstX) / last : 0
  const x = (index: number) => (last > 0 ? firstX + index * step : lastX)
  const y = (value: number) => BOTTOM - ((value - min) / (max - min)) * (BOTTOM - TOP)

  const pathOf = (key: Key) => {
    let path = ''
    let drawing = false
    trend.forEach((row, index) => {
      const value = row[key]
      if (value == null) {
        drawing = false
        return
      }
      path += `${drawing ? 'L' : 'M'}${x(index)} ${y(value)}`
      drawing = true
    })
    return path
  }

  const end = trend[last]
  const learn = end?.learning_rate ?? null
  const task = end?.completion_rate ?? null
  const learnAbove = learn == null || task == null || learn >= task
  const labelY = (value: number, above: boolean) => {
    const point = y(value)
    const upper = point - 13
    const lower = point + 24
    if (above) return upper < 14 && (learn == null || task == null) ? lower : Math.max(upper, 12)
    return lower > BOTTOM + 6 && (learn == null || task == null) ? upper : Math.min(lower, BOTTOM + 6)
  }

  const tipRow = active == null ? null : trend[active]

  return (
    <div ref={ref} className={styles.plot}>
      <svg className={styles.plotSvg} width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="group" aria-label="학습률 추이 차트">
        {last >= 0 ? <rect x={lastX - BAND / 2} y={0} width={BAND} height={HEIGHT} rx={4} fill={colors.primary50} /> : null}
        {active != null && active !== last ? (
          <rect x={x(active) - BAND / 2} y={0} width={BAND} height={HEIGHT} rx={4} fill={colors.gray50} />
        ) : null}
        {ticks.map((tick) => (
          <g key={tick}>
            <rect x={LEFT} y={y(tick)} width={WIDTH - LEFT} height={1} fill={mobileColors.divider} />
            <text x={0} y={y(tick) + 4} fontSize={12} fontWeight={500} fill={mobileColors.sub}>{tick}%</text>
          </g>
        ))}
        {SERIES.map((series) => (
          <g key={series.key}>
            <path d={pathOf(series.key)} fill="none" stroke={series.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            {trend.map((row, index) => {
              const value = row[series.key]
              return value == null ? null : (
                <circle key={row.week_start} cx={x(index)} cy={y(value)} r={4} fill={colors.white} stroke={series.color} strokeWidth={2} />
              )
            })}
          </g>
        ))}
        {SERIES.map((series) => {
          const value = end?.[series.key]
          if (value == null) return null
          const above = series.key === 'learning_rate' ? learnAbove : !learnAbove
          return (
            <text key={series.key} x={x(last)} y={labelY(value, above)} textAnchor="middle" fontSize={14} fontWeight={700} fill={series.color}>
              {value}%
            </text>
          )
        })}
        {trend.map((row, index) => (
          <text
            key={row.week_start}
            x={x(index)}
            y={188}
            textAnchor="middle"
            fontSize={12}
            fontWeight={index === last ? 700 : 500}
            fill={index === last ? colors.primary500 : mobileColors.sub}
          >
            {row.label}
          </text>
        ))}
        {trend.map((row, index) => (
          <rect
            key={row.week_start}
            className={styles.plotHit}
            x={x(index) - (step || BAND) / 2}
            y={0}
            width={step || BAND}
            height={HEIGHT}
            role="button"
            tabIndex={0}
            aria-label={`${row.label} 학습률 ${row.learning_rate ?? '없음'}, 과제 완료율 ${row.completion_rate ?? '없음'}`}
            onClick={() => setActive(active === index ? null : index)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                setActive(active === index ? null : index)
              }
            }}
          />
        ))}
      </svg>
      {tipRow && (tipRow.learning_rate != null || tipRow.completion_rate != null) ? (
        <div className={styles.tip} data-side={active != null && active < 2 ? 'right' : 'left'} role="status">
          <p className={styles.tipTitle}>{tipRow.label}</p>
          {[...SERIES].reverse().map((series) => {
            const value = tipRow[series.key]
            return value == null ? null : (
              <p key={series.key} className={styles.tipRow}>
                <span className={styles.legendItem}>
                  <i className={styles.dot[series.tone]} />
                  {series.name}
                </span>
                <span className={styles.tipValue}>{value}%</span>
              </p>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
