'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  usePlotArea,
  useXAxisScale,
  type TooltipContentProps,
  type XAxisTickContentProps,
} from 'recharts'
import { compareClassName } from '@/lib/compareClassName'
import { colors } from '@/styles/tokens/colors'
import { homeService } from '@/services/home'
import type { WeekReport } from '@/types/home'
import * as styles from './HomeWeekReport.css'

function rateText(value: number | null): string {
  return value == null ? '—' : String(value)
}

function deltaText(value: number | null): string | null {
  if (value == null || value === 0) return null
  return value > 0 ? `↑${value}` : `↓${Math.abs(value)}`
}

const TASK_GREEN = '#4CA67A'

function RingDot({ cx, cy, stroke }: { cx?: number; cy?: number; stroke?: string }) {
  if (typeof cx !== 'number' || typeof cy !== 'number' || Number.isNaN(cx) || Number.isNaN(cy)) return null
  return <circle cx={cx} cy={cy} r={3.5} fill={colors.white} stroke={stroke ?? colors.primary500} strokeWidth={2} />
}

function tipNumber(value: unknown): number | null {
  if (typeof value === 'number' && !Number.isNaN(value)) return value
  if (typeof value === 'string' && value !== '' && !Number.isNaN(Number(value))) return Number(value)
  return null
}

function TrendTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || payload.length === 0) return null
  const rows = payload.flatMap((item) => {
    const value = tipNumber(item.value)
    const name = typeof item.name === 'string' || typeof item.name === 'number' ? String(item.name) : ''
    if (value == null || name === '') return []
    return [{ name, value, tone: item.dataKey === 'completion_rate' ? 'task' : 'learn' }]
  })
  if (rows.length === 0) return null
  return (
    <div className={styles.tip}>
      <p className={styles.tipTitle}>{label}</p>
      {rows.map((row) => (
        <p key={row.name} className={styles.tipRow}>
          <span className={styles.tipLabel}>
            <i className={styles.swatch} data-tone={row.tone} />
            {row.name}
          </span>
          <span>{row.value}%</span>
        </p>
      ))}
    </div>
  )
}

export function asOfLabel(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const read = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  const hour = read('hour') === '24' ? '00' : read('hour')
  return `${read('month')}.${read('day')} ${hour}:${read('minute')} 기준`
}

function WeekBand({ label }: { label: string }) {
  const xScale = useXAxisScale()
  const plot = usePlotArea()
  if (!xScale || !plot || label === '') return null
  const center = xScale(label, { position: 'middle' })
  if (center == null || Number.isNaN(center)) return null
  const width = 61
  return <rect x={center - width / 2} y={plot.y} width={width} height={plot.height} fill={colors.primary50} />
}

type PointLabelProps = {
  x?: number | string
  y?: number | string
  value?: number | string | boolean | null
  index?: number
}

function pointValue(value: PointLabelProps['value']): number | string | null {
  return typeof value === 'number' || typeof value === 'string' ? value : null
}

function percentScale(rows: WeekReport['trend']): { domain: [number, number]; ticks: number[] } {
  const values = rows.flatMap((row) => [row.learning_rate, row.completion_rate]).filter((value): value is number => value != null)
  if (values.length === 0) return { domain: [0, 100], ticks: [0, 25, 50, 75, 100] }
  const low = Math.min(...values)
  const high = Math.max(...values)
  const span = high - low
  const pad = span === 0 ? 10 : Math.max(5, span * 0.25)
  let min = Math.max(0, Math.floor((low - pad) / 5) * 5)
  let max = Math.min(100, Math.ceil((high + pad) / 5) * 5)
  if (max - min < 20) {
    min = Math.max(0, max - 20)
    max = Math.min(100, min + 20)
  }
  const step = max - min <= 20 ? 5 : max - min <= 50 ? 10 : 25
  const ticks: number[] = []
  for (let value = min; value <= max; value += step) ticks.push(value)
  if (ticks[ticks.length - 1] !== max) ticks.push(max)
  return { domain: [min, max], ticks }
}

function PointLabel({
  x,
  y,
  value,
  index,
  color,
  lastIndex,
  place,
}: {
  x?: number | string
  y?: number | string
  value?: number | string | null
  index?: number
  color: string
  lastIndex: number
  place: 'above' | 'below'
}) {
  if (index !== lastIndex || value == null || value === '') return null
  const px = typeof x === 'number' ? x : Number(x)
  const py = typeof y === 'number' ? y : Number(y)
  if (Number.isNaN(px) || Number.isNaN(py)) return null
  return (
    <text
      x={px}
      y={place === 'above' ? py - 12 : py + 18}
      textAnchor="middle"
      fill={color}
      fontSize={12}
      fontWeight={700}
    >
      {value}%
    </text>
  )
}

function Donut({
  present,
  late,
  absent,
  other,
  rate,
}: WeekReport['attendance'] & { rate: number | null }) {
  const slices = [
    { value: present, color: colors.primary500 },
    { value: late, color: '#8FB0F2' },
    { value: absent, color: '#F3A0A8' },
    { value: other, color: colors.gray300 },
  ].filter((slice) => slice.value > 0)
  const total = slices.reduce((sum, slice) => sum + slice.value, 0)
  const radius = 66
  const circumference = 2 * Math.PI * radius
  let offset = 0
  return (
    <div className={styles.donutWrap}>
      <svg viewBox="0 0 160 160" className={styles.donut} aria-hidden>
        <circle cx="80" cy="80" r={radius} fill="none" stroke={colors.gray75} strokeWidth="20" />
        {total > 0
          ? slices.map((slice) => {
              const length = (slice.value / total) * circumference
              const dash = `${length} ${circumference - length}`
              const node = (
                <circle
                  key={slice.color}
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke={slice.color}
                  strokeWidth="20"
                  strokeDasharray={dash}
                  strokeDashoffset={-offset}
                  transform="rotate(-90 80 80)"
                />
              )
              offset += length
              return node
            })
          : null}
      </svg>
      <div className={styles.donutCenter}>
        <span className={styles.donutRate}>{rate == null ? '—' : `${rate}%`}</span>
        <span className={styles.donutCaption}>출석률</span>
      </div>
    </div>
  )
}

export default function HomeWeekReport() {
  const [classId, setClassId] = useState<number | null>(null)
  const [report, setReport] = useState<WeekReport | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attentionOpen, setAttentionOpen] = useState(false)

  useEffect(() => {
    if (classId == null || !report) return
    if (!report.classes.some((row) => row.id === classId)) setClassId(null)
  }, [classId, report])

  useEffect(() => {
    let cancelled = false
    setAttentionOpen(false)
    setStatus('loading')
    void homeService
      .weekReport(classId ?? undefined)
      .then((result) => {
        if (!cancelled) {
          setReport(result)
          setStatus('ready')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [classId])

  const trend = report?.trend ?? []
  const hasRate = trend.some((row) => row.learning_rate != null || row.completion_rate != null)
  const scale = percentScale(trend)
  const chartRows = trend.map((row, index) =>
    hasRate ? row : { ...row, scaleTop: index === 0 ? 100 : null, scaleBottom: index === 0 ? 0 : null },
  )
  const classMode = classId != null
  const delta = classMode ? null : deltaText(report?.completion_delta ?? null)
  const attendance = report?.attendance
  const completionLow = classMode && report?.completion_rate != null && report.completion_rate < 80
  const summary = classMode ? report?.class_summary ?? null : null
  const summaryName =
    summary?.class_name ?? report?.classes.find((row) => row.id === classId)?.name ?? ''
  const scoreDelta = deltaText(summary?.score_delta ?? null)
  const attention = summary?.attention ?? []
  const attentionMore = attention.length > 4
  const attentionVisible = attentionOpen ? attention : attention.slice(0, 4)
  const noLessons = status === 'ready' && (report?.classes.length ?? 0) === 0

  return (
    <section className={styles.card} aria-label="주간 리포트">
      <div className={styles.head}>
        <h2 className={styles.title}>{report ? `${report.week_label} 리포트` : '이번 주 리포트'}</h2>
        <div className={styles.filterRow}>
          {noLessons ? null : (
            <div className={styles.filters} role="tablist" aria-label="반">
              <button
                type="button"
                className={styles.filter}
                data-active={classId == null ? 'true' : 'false'}
                onClick={() => setClassId(null)}
              >
                전체
              </button>
              {[...(report?.classes ?? [])]
                .sort((a, b) => compareClassName(a.name, b.name))
                .map((row) => (
                <button
                  key={row.id}
                  type="button"
                  className={styles.filter}
                  data-active={classId === row.id ? 'true' : 'false'}
                  onClick={() => setClassId(row.id)}
                >
                  {row.name}
                </button>
              ))}
            </div>
          )}
          <p className={styles.asOf}>{report ? asOfLabel(report.as_of) : ''}</p>
        </div>
      </div>

      {status === 'error' ? <p className={styles.empty}>리포트를 불러오지 못했어요.</p> : null}

      {noLessons ? (
        <div className={styles.blank}>
          <div className={styles.blankMark}>
            <img
              className={styles.blankGlyph}
              src="/home/week-report-empty.svg"
              alt=""
              width={63.6923}
              height={58.2017}
            />
          </div>
          <p className={styles.blankTitle}>아직 이번 주 기록이 없어요</p>
          <p className={styles.blankBody}>수업을 입력하면 출석률, 과제 완료율, 학습률 추이가 여기에 쌓여요.</p>
          <Link href="/lesson" className={styles.blankAction}>
            이번 주 수업 입력하기
          </Link>
        </div>
      ) : null}

      {noLessons ? null : <>
      <div className={styles.kpis}>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>{classMode ? '이번 주 수업' : '이번주 수업'}</p>
          <p className={styles.kpiValue}>
            {report ? report.lesson_count : '—'}
            <span className={styles.unit}>{classMode ? '회' : '개'}</span>
          </p>
        </div>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>{classMode ? '반 학생' : '전체 학생'}</p>
          <p className={styles.kpiValue}>
            {report ? report.student_count : '—'}
            <span className={styles.unit}>명</span>
          </p>
        </div>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>이번 주 출석률</p>
          <p className={styles.kpiValue}>
            {rateText(report?.attendance_rate ?? null)}
            {report?.attendance_rate != null ? <span className={styles.unit}>%</span> : null}
          </p>
        </div>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>과제 완료율</p>
          <p className={styles.kpiValue} data-low={completionLow ? 'true' : 'false'}>
            {rateText(report?.completion_rate ?? null)}
            {report?.completion_rate != null ? <span className={styles.unit}>%</span> : null}
            {delta ? <span className={styles.delta} data-up={delta.startsWith('↑') ? 'true' : 'false'}>{delta}</span> : null}
          </p>
        </div>
      </div>

      <div className={styles.charts}>
        <div className={styles.trend}>
          <div className={styles.chartHead}>
            <h3 className={styles.chartTitle}>학습율 추이</h3>
            <span className={styles.legend}>
              <span className={styles.legendItem}><i className={styles.swatch} data-tone="learn" />학습율</span>
              <span className={styles.legendItem}><i className={styles.swatch} data-tone="task" />과제 완료율</span>
            </span>
          </div>
          <div className={styles.chartBox}>
            {report ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartRows} margin={{ top: 18, right: 8, left: 0, bottom: 4 }}>
                  <CartesianGrid vertical={false} stroke={colors.gray100} />
                  <WeekBand label={report.trend[report.trend.length - 1]?.label ?? ''} />
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    padding={{ left: 28, right: 28 }}
                    tick={(props: XAxisTickContentProps) => {
                      const last = props.index === report.trend.length - 1
                      const y = typeof props.y === 'number' ? props.y : Number(props.y)
                      return (
                        <text
                          x={props.x}
                          y={y + 16}
                          textAnchor="middle"
                          fill={last ? colors.primary500 : colors.gray500}
                          fontSize={12}
                          fontWeight={last ? 700 : 500}
                        >
                          {props.payload?.value}
                        </text>
                      )
                    }}
                  />
                  <YAxis
                    domain={scale.domain}
                    ticks={scale.ticks}
                    allowDecimals={false}
                    interval={0}
                    width={40}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: colors.gray500, fontWeight: 500 }}
                    tickFormatter={(value: number) => `${value}%`}
                  />
                  <Tooltip filterNull content={(props) => <TrendTooltip {...props} />} />
                  {hasRate ? null : (
                    <>
                      <Line dataKey="scaleTop" stroke="transparent" dot={false} activeDot={false} legendType="none" tooltipType="none" />
                      <Line dataKey="scaleBottom" stroke="transparent" dot={false} activeDot={false} legendType="none" tooltipType="none" />
                    </>
                  )}
                  <Line
                    type="linear"
                    dataKey="learning_rate"
                    name="학습율"
                    stroke={colors.primary500}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    dot={(props: { cx?: number; cy?: number; stroke?: string }) => <RingDot {...props} />}
                    activeDot={(props: { cx?: number; cy?: number; stroke?: string }) => <RingDot {...props} />}
                    connectNulls={false}
                    label={(props: PointLabelProps) => (
                      <PointLabel
                        x={props.x}
                        y={props.y}
                        value={pointValue(props.value)}
                        index={props.index}
                        color={colors.primary500}
                        lastIndex={report.trend.length - 1}
                        place="above"
                      />
                    )}
                  />
                  <Line
                    type="linear"
                    dataKey="completion_rate"
                    name="과제 완료율"
                    stroke={TASK_GREEN}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    dot={(props: { cx?: number; cy?: number; stroke?: string }) => <RingDot {...props} />}
                    activeDot={(props: { cx?: number; cy?: number; stroke?: string }) => <RingDot {...props} />}
                    connectNulls={false}
                    label={(props: PointLabelProps) => (
                      <PointLabel
                        x={props.x}
                        y={props.y}
                        value={pointValue(props.value)}
                        index={props.index}
                        color={TASK_GREEN}
                        lastIndex={report.trend.length - 1}
                        place="below"
                      />
                    )}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className={styles.empty}>{status === 'loading' ? '불러오는 중' : ''}</p>
            )}
          </div>
        </div>

        <div className={styles.sep} aria-hidden />

        <div className={styles.attend}>
          <div className={styles.chartHead}>
            <h3 className={styles.chartTitle}>이번 주 출석</h3>
            {attendance ? (
              <span className={styles.chartMeta}>
                {attendance.present + attendance.late} / {attendance.present + attendance.late + attendance.absent + attendance.other}
              </span>
            ) : null}
          </div>
          {report ? (
            <Donut {...report.attendance} rate={report.attendance_rate} />
          ) : null}
          {attendance ? (
            <p className={styles.attendLegend}>
              <span className={styles.attendItem}><i className={styles.swatch} data-tone="present" />출석 {attendance.present}</span>
              <span className={styles.attendItem}><i className={styles.swatch} data-tone="late" />지각 {attendance.late}</span>
              <span className={styles.attendItem}><i className={styles.swatch} data-tone="absent" />결석 {attendance.absent}</span>
              {attendance.other > 0 ? (
                <span className={styles.attendItem}><i className={styles.swatch} />기타 {attendance.other}</span>
              ) : null}
            </p>
          ) : null}
        </div>

        <div className={styles.sep} aria-hidden />

        <div className={styles.barsCol} data-mode={classMode ? 'summary' : 'bars'}>
          {classMode ? (
            <>
              <h3 className={styles.chartTitle}>{summaryName ? `${summaryName} 요약` : '반 요약'}</h3>
              <div className={styles.summary}>
                <div>
                  <p className={styles.summaryLabel}>| 반 평균 점수</p>
                  <p className={styles.summaryValueRow}>
                    <span className={styles.summaryValue}>
                      {summary?.score_average == null ? '—' : `${summary.score_average}점`}
                    </span>
                    {scoreDelta ? (
                      <span className={styles.summaryDelta} data-up={scoreDelta.startsWith('↑') ? 'true' : 'false'}>
                        {scoreDelta}
                      </span>
                    ) : null}
                  </p>
                </div>
                <div className={styles.summaryBlock}>
                  <div className={styles.summaryRateRow}>
                    <p className={styles.summaryLabel}>| 과제 완료율</p>
                    <span className={styles.summaryRate} data-low={completionLow ? 'true' : 'false'}>
                      {report?.completion_rate == null ? '—' : `${report.completion_rate}%`}
                    </span>
                  </div>
                  <span className={styles.track}>
                    <span
                      className={styles.fill}
                      data-low={completionLow ? 'true' : 'false'}
                      style={{ width: `${report?.completion_rate ?? 0}%` }}
                    />
                  </span>
                  {summary?.completion_note ? <p className={styles.summaryNote}>{summary.completion_note}</p> : null}
                </div>
                <div>
                  <p className={styles.summaryLabel}>| 관심이 필요한 학생</p>
                  {summary && summary.attention.length === 0 ? (
                    <p className={styles.summaryNote}>지금은 챙겨볼 학생이 없어요.</p>
                  ) : null}
                  <ul className={styles.summaryStudents}>
                    {attentionVisible.map((student, index) => (
                      <li key={`${student.student_id}-${index}`} className={styles.summaryStudent}>
                        <Link href={`/students/${student.student_id}`} className={styles.summaryName}>
                          {student.student_name}
                        </Link>
                        <span className={styles.summaryReason}>{student.text}</span>
                      </li>
                    ))}
                  </ul>
                  {attentionMore && !attentionOpen ? (
                    <button type="button" className={styles.summaryMore} onClick={() => setAttentionOpen(true)}>
                      더보기
                    </button>
                  ) : null}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className={styles.chartHead}>
                <h3 className={styles.chartTitle}>반별 과제 완료율</h3>
                <span className={styles.chartMeta}>
                  {report?.completion_rate == null ? '' : `평균 ${report.completion_rate}%`}
                </span>
              </div>
              {report && report.class_completion.length === 0 ? <p className={styles.empty}>이번 주 완료 기록이 없어요.</p> : null}
              <ul className={styles.bars}>
                {(report?.class_completion ?? []).map((row) => {
                  const low = row.rate != null && row.rate < 80
                  return (
                    <li key={row.class_id}>
                      <span className={styles.barLabel}>
                        <span>{row.class_name}</span>
                        <span className={styles.barRate} data-low={low ? 'true' : 'false'}>{row.rate}%</span>
                      </span>
                      <span className={styles.track}>
                        <span
                          className={styles.fill}
                          data-low={low ? 'true' : 'false'}
                          style={{ width: `${row.rate ?? 0}%` }}
                        />
                      </span>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </div>
      </div>
      </>}
    </section>
  )
}
