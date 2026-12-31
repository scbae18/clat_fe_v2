'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import * as kit from '@/components/mobile/MobileKit.css'
import type { ScoreHistoryPoint } from '@/services/studentDashboard'
import { colors } from '@/styles/tokens/colors'
import { mobileColors } from '@/styles/tokens/mobile'
import { buildSeries } from '../../ScoreLineChart'
import * as styles from './MobileStudent.css'

const TOP = 16
const STEP = 45
const BOTTOM = TOP + STEP * 4
const HEIGHT = BOTTOM + 28
const LEFT = 40
const TICKS = [100, 75, 50, 25]

const y = (value: number) => BOTTOM - (Math.max(0, Math.min(100, value)) / 100) * STEP * 4
const shortDate = (date: string) => `${Number(date.slice(5, 7))}/${Number(date.slice(8, 10))}`
const num = (value: number | null | undefined, digits = 1) =>
  value == null || !Number.isFinite(value) ? '—' : digits === 0 ? String(Math.round(value)) : value.toFixed(digits)

function Swatch({ color }: { color: string }) {
  return (
    <svg width={8} height={8} aria-hidden>
      <circle cx={4} cy={4} r={4} fill={color} />
    </svg>
  )
}

export default function MobileScoreChart({ rows }: { rows: ScoreHistoryPoint[] }) {
  const { xKeys, series } = useMemo(() => buildSeries(rows), [rows])
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(342)
  const [active, setActive] = useState<number | null>(null)
  const empty = series.length === 0

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width) || 342))
    observer.observe(el)
    return () => observer.disconnect()
  }, [empty])

  if (empty) return <p className={kit.empty}>표시할 점수 기록이 없습니다.</p>

  const count = xKeys.length
  const first = LEFT + 12
  const last = width - 24
  const gap = count > 1 ? (last - first) / (count - 1) : 0
  const x = (index: number) => (count > 1 ? first + index * gap : (first + last) / 2)
  const dateEvery = Math.max(1, Math.ceil(40 / (gap || 40)))
  const valueEvery = Math.max(1, Math.ceil(24 / (gap || 24)))
  const dense = gap > 0 && gap < 14

  const byIndex = new Map<number, Array<{ color: string; meta: (typeof series)[number]['points'][number]['meta'] }>>()
  for (const s of series) {
    for (const point of s.points) {
      byIndex.set(point.xIdx, [...(byIndex.get(point.xIdx) ?? []), { color: s.color, meta: point.meta }])
    }
  }
  const indexes = [...byIndex.keys()].sort((a, b) => a - b)
  const picked = active == null ? undefined : byIndex.get(active)

  return (
    <>
      <div className={styles.legend}>
        <p className={styles.caption}>만점이 있는 점수만 100점 만점으로 바꿔서 보여줘요.</p>
        <div className={styles.legendKeys}>
          {series.map((s) => (
            <span key={s.itemName} className={styles.legendKey}>
              <Swatch color={s.color} />
              {s.itemName}
            </span>
          ))}
        </div>
      </div>
      <div ref={ref}>
        <svg className={styles.chart} height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} role="group" aria-label="점수 추이 차트">
          {TICKS.map((tick) => (
            <g key={tick}>
              <rect x={LEFT} y={y(tick)} width={width - LEFT} height={1} fill={mobileColors.divider} />
              <text x={0} y={y(tick) + 4} fontSize={12} fontWeight={500} fill={mobileColors.sub}>
                {tick}%
              </text>
            </g>
          ))}
          {active != null && picked ? <rect x={x(active) - 1} y={TOP} width={2} height={BOTTOM - TOP} fill={colors.primary200} /> : null}
          {series.map((s) => (
            <g key={s.itemName}>
              <path
                d={s.points.map((p, i) => `${i ? 'L' : 'M'}${x(p.xIdx)} ${y(p.meta.studentValue)}`).join(' ')}
                fill="none"
                stroke={s.color}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {s.points.map((p, i) => {
                const isLast = i === s.points.length - 1
                const cx = x(p.xIdx)
                const cy = y(p.meta.studentValue)
                const showValue = (s.points.length - 1 - i) % valueEvery === 0
                const above = (byIndex.get(p.xIdx) ?? []).some((other) => other.meta.studentValue > p.meta.studentValue)
                // 바닥 근처에서는 날짜와 겹치지 않게 점 옆에 쓴다.
                const beside = above && cy + 20 > BOTTOM + 8
                return (
                  <g key={`${p.xIdx}-${i}`}>
                    <circle cx={cx} cy={cy} r={active === p.xIdx ? 5 : dense ? 2.5 : 4} fill={colors.white} stroke={s.color} strokeWidth={2} />
                    {showValue ? (
                      <text
                        x={beside ? cx + (isLast ? -9 : 9) : cx}
                        y={beside ? cy + 4 : above ? cy + 20 : cy - 11}
                        textAnchor={beside ? (isLast ? 'end' : 'start') : 'middle'}
                        stroke={colors.white}
                        strokeWidth={3}
                        strokeLinejoin="round"
                        paintOrder="stroke"
                        fontSize={12}
                        fontWeight={700}
                        fill={isLast ? s.color : mobileColors.body}
                      >
                        {Math.round(p.meta.studentValue)}
                      </text>
                    ) : null}
                  </g>
                )
              })}
            </g>
          ))}
          {indexes.map((index, i) => {
            const points = byIndex.get(index) ?? []
            const meta = points[0].meta
            const hitWidth = gap || 48
            const toggle = () => setActive(active === index ? null : index)
            return (
              <g key={index}>
                {(indexes.length - 1 - i) % dateEvery === 0 ? (
                  <text x={x(index)} y={HEIGHT - 4} textAnchor="middle" fontSize={12} fontWeight={500} fill={mobileColors.sub}>
                    {shortDate(meta.lesson_date)}
                  </text>
                ) : null}
                <rect
                  className={styles.hit}
                  x={x(index) - hitWidth / 2}
                  y={0}
                  width={hitWidth}
                  height={HEIGHT}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active === index}
                  aria-label={`${meta.lesson_date} ${points.map((p) => `${p.meta.item_name} ${p.meta.rawLabel}`).join(', ')}`}
                  onClick={toggle}
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter' && event.key !== ' ') return
                    event.preventDefault()
                    toggle()
                  }}
                />
              </g>
            )
          })}
        </svg>
      </div>
      {picked ? (
        <div className={styles.detail} role="status">
          <p className={styles.caption}>
            {picked[0].meta.lesson_date} · {picked[0].meta.class_name}
          </p>
          {picked.map(({ color, meta }) => (
            <div key={meta.item_name} className={styles.detailSeries}>
              <strong className={styles.legendKey}>
                <Swatch color={color} />
                {meta.item_name}
              </strong>
              {[
                ['입력', meta.rawLabel],
                ['내 점수', `${num(meta.studentValue)}%`],
                ['반 평균', num(meta.lesson_avg)],
                ['반 최고', num(meta.lesson_high, 0)],
              ].map(([label, value]) => (
                <div key={label} className={styles.detailRow}>
                  <span>{label}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </>
  )
}
