'use client'

import { useEffect, useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type XAxisTickContentProps,
} from 'recharts'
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

function asOfLabel(iso: string): string {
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
  const radius = 52
  const circumference = 2 * Math.PI * radius
  let offset = 0
  return (
    <div className={styles.donutWrap}>
      <svg viewBox="0 0 160 160" className={styles.donut} aria-hidden>
        <circle cx="80" cy="80" r={radius} fill="none" stroke={colors.gray75} strokeWidth="22" />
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
                  strokeWidth="22"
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

  useEffect(() => {
    let cancelled = false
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

  const delta = deltaText(report?.completion_delta ?? null)
  const attendance = report?.attendance

  return (
    <section className={styles.card} aria-label="주간 리포트">
      <div className={styles.head}>
        <div className={styles.headMain}>
          <h2 className={styles.title}>{report ? `${report.week_label} 리포트` : '이번 주 리포트'}</h2>
          <div className={styles.filters} role="tablist" aria-label="반">
            <button
              type="button"
              className={styles.filter}
              data-active={classId == null ? 'true' : 'false'}
              onClick={() => setClassId(null)}
            >
              전체
            </button>
            {(report?.classes ?? []).map((row) => (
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
        </div>
        <p className={styles.asOf}>{report ? asOfLabel(report.as_of) : ''}</p>
      </div>

      {status === 'error' ? <p className={styles.empty}>리포트를 불러오지 못했어요.</p> : null}

      <div className={styles.kpis}>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>이번주 수업</p>
          <p className={styles.kpiValue}>
            {report ? report.lesson_count : '—'}
            <span className={styles.unit}>개</span>
          </p>
        </div>
        <div className={styles.kpi}>
          <p className={styles.kpiLabel}>전체 학생</p>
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
          <p className={styles.kpiValue}>
            {rateText(report?.completion_rate ?? null)}
            {report?.completion_rate != null ? <span className={styles.unit}>%</span> : null}
            {delta ? <span className={styles.delta} data-up={delta.startsWith('↑') ? 'true' : 'false'}>{delta}</span> : null}
          </p>
        </div>
      </div>

      <div className={styles.charts}>
        <div className={styles.chart}>
          <div className={styles.chartHead}>
            <h3 className={styles.chartTitle}>학습율 추이</h3>
            <span className={styles.legend}>
              <i className={styles.swatch} data-tone="learn" /> 학습율
              <i className={styles.swatch} data-tone="task" /> 과제 완료율
            </span>
          </div>
          <div className={styles.chartBox}>
            {report ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={report.trend} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke={colors.gray100} />
                  {report.trend.length > 0 ? (
                    <ReferenceArea
                      x1={report.trend[report.trend.length - 1]?.label}
                      x2={report.trend[report.trend.length - 1]?.label}
                      fill={colors.primary50}
                      fillOpacity={1}
                    />
                  ) : null}
                  <XAxis
                    dataKey="label"
                    axisLine={false}
                    tickLine={false}
                    tick={(props: XAxisTickContentProps) => {
                      const last = props.index === report.trend.length - 1
                      const y = typeof props.y === 'number' ? props.y : Number(props.y)
                      return (
                        <text
                          x={props.x}
                          y={y + 14}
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
                    domain={[70, 100]}
                    ticks={[70, 80, 90, 100]}
                    width={36}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: colors.gray500 }}
                    tickFormatter={(value: number) => `${value}%`}
                  />
                  <Tooltip />
                  <Line type="monotone" dataKey="learning_rate" name="학습율" stroke={colors.primary500} strokeWidth={2} dot={{ r: 4 }} connectNulls={false} />
                  <Line type="monotone" dataKey="completion_rate" name="과제 완료율" stroke="#4CA67A" strokeWidth={2} dot={{ r: 4 }} connectNulls={false} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className={styles.empty}>{status === 'loading' ? '불러오는 중' : ''}</p>
            )}
          </div>
        </div>

        <div className={styles.chart}>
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

        <div className={styles.chart}>
          <div className={styles.chartHead}>
            <h3 className={styles.chartTitle}>반별 과제 완료율</h3>
            <span className={styles.chartMeta}>
              {report?.completion_rate == null ? '' : `평균 ${report.completion_rate}%`}
            </span>
          </div>
          {report && report.class_completion.length === 0 ? <p className={styles.empty}>이번 주 완료 기록이 없어요.</p> : null}
          <ul className={styles.bars}>
            {(report?.class_completion ?? []).map((row) => (
              <li key={row.class_id}>
                <span className={styles.barLabel}>
                  <span>{row.class_name}</span>
                  <span>{row.rate}%</span>
                </span>
                <span className={styles.track}>
                  <span
                    className={styles.fill}
                    data-low={row.rate != null && row.rate < 80 ? 'true' : 'false'}
                    style={{ width: `${row.rate ?? 0}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
