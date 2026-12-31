'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { compareClassName } from '@/lib/compareClassName'
import { homeService } from '@/services/home'
import { colors } from '@/styles/tokens/colors'
import { mobileColors } from '@/styles/tokens/mobile'
import type { WeekReport } from '@/types/home'
import { asOfLabel } from '../../HomeWeekReport/HomeWeekReport'
import * as home from '../MobileHome.css'
import TrendChart from './TrendChart'
import * as styles from './MobileWeekReport.css'

function Delta({ value, unit }: { value: number | null; unit: string }) {
  if (value == null || value === 0) return null
  return (
    <span className={styles.delta} data-up={value > 0}>
      {value > 0 ? '↑' : '↓'} {Math.abs(value)}
      {unit}
    </span>
  )
}

function Metric({
  label,
  value,
  unit,
  delta = null,
  brand = false,
  low = false,
}: {
  label: string
  value: number | null | undefined
  unit: string
  delta?: number | null
  brand?: boolean
  low?: boolean
}) {
  return (
    <div className={styles.metric} data-brand={brand}>
      <p className={styles.metricLabel}>{label}</p>
      <p className={styles.metricValue} data-low={low}>
        <span className={styles.metricNum}>{value ?? '—'}</span>
        {value != null ? <span className={styles.metricUnit}>{unit}</span> : null}
        <Delta value={delta} unit="%p" />
      </p>
    </div>
  )
}

function Progress({ value, low }: { value: number | null | undefined; low: boolean }) {
  const width = Math.max(0, Math.min(100, value ?? 0))
  return (
    <svg className={styles.track} data-low={low} aria-hidden>
      {width > 0 ? <rect width={`${width}%`} height="8" rx="4" fill="currentColor" /> : null}
    </svg>
  )
}

const SLICES = [
  { key: 'present', label: '출석', color: colors.primary500, tone: 'brand' },
  { key: 'late', label: '지각', color: colors.primary300, tone: 'late' },
  { key: 'absent', label: '결석', color: colors.error200, tone: 'absent' },
  { key: 'other', label: '기타', color: colors.gray300, tone: 'other' },
] as const

function Donut({ attendance, rate, total }: { attendance: WeekReport['attendance']; rate: number | null; total: number }) {
  const thickness = 25.6
  const radius = 80 - thickness / 2
  const circumference = 2 * Math.PI * radius
  let offset = 0
  return (
    <div className={styles.donut}>
      <svg width="160" height="160" viewBox="0 0 160 160" aria-hidden>
        <circle cx="80" cy="80" r={radius} fill="none" stroke={mobileColors.divider} strokeWidth={thickness} />
        {SLICES.map((slice) => {
          const value = attendance[slice.key]
          if (value <= 0) return null
          const length = (value / total) * circumference
          const node = (
            <circle
              key={slice.key}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={slice.color}
              strokeWidth={thickness}
              strokeDasharray={`${length} ${circumference - length}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 80 80)"
            />
          )
          offset += length
          return node
        })}
      </svg>
      <div className={styles.donutCenter}>
        <span className={styles.donutRate}>{rate == null ? '—' : `${rate}%`}</span>
        <span className={styles.donutCaption}>출석률</span>
      </div>
    </div>
  )
}

export default function MobileWeekReport() {
  const [classId, setClassId] = useState<number | null>(null)
  const [report, setReport] = useState<WeekReport | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attentionOpen, setAttentionOpen] = useState(false)

  useEffect(() => {
    let cancelled = false
    homeService
      .weekReport(classId ?? undefined)
      .then((result) => {
        if (cancelled) return
        if (classId != null && !result.classes.some((row) => row.id === classId)) {
          setClassId(null)
          return
        }
        setReport(result)
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [classId])

  const choose = (id: number | null) => {
    if (id === classId) return
    setClassId(id)
    setAttentionOpen(false)
    setStatus('loading')
  }

  const classMode = classId != null
  const classes = [...(report?.classes ?? [])].sort((a, b) => compareClassName(a.name, b.name))
  const noLessons = status === 'ready' && classes.length === 0
  const completionLow = classMode && report?.completion_rate != null && report.completion_rate < 80
  const summary = classMode ? report?.class_summary ?? null : null
  const summaryName = summary?.class_name ?? classes.find((row) => row.id === classId)?.name ?? ''
  const attention = summary?.attention ?? []
  const attendance = report?.attendance
  const total = attendance ? attendance.present + attendance.late + attendance.absent + attendance.other : 0

  return (
    <section className={home.section} aria-label="주간 리포트" aria-busy={status === 'loading'}>
      <div className={styles.head}>
        <div className={styles.headText}>
          <h2 className={home.title}>{report ? `${report.week_label} 리포트` : '이번 주 리포트'}</h2>
          {report ? <p className={home.sub}>{asOfLabel(report.as_of)}</p> : null}
        </div>
        {classes.length > 0 ? (
          <div className={styles.filters} role="group" aria-label="반">
            <button type="button" className={styles.filter} aria-pressed={!classMode} onClick={() => choose(null)}>
              전체
            </button>
            {classes.map((row) => (
              <button
                key={row.id}
                type="button"
                className={styles.filter}
                aria-pressed={classId === row.id}
                onClick={() => choose(row.id)}
              >
                {row.name}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {status === 'error' ? <p className={home.notice}>리포트를 불러오지 못했어요.</p> : null}
      {status === 'loading' && !report ? <p className={home.notice}>불러오는 중</p> : null}

      {noLessons ? (
        <div className={styles.blank}>
          <img className={styles.blankGlyph} src="/home/week-report-empty.svg" alt="" width={64} height={58} />
          <p className={styles.blankTitle}>아직 이번 주 기록이 없어요</p>
          <p className={styles.blankBody}>수업을 입력하면 출석률, 과제 완료율, 학습률 추이가 여기에 쌓여요.</p>
          <Link href="/lesson" className={styles.blankAction}>이번 주 수업 입력하기</Link>
        </div>
      ) : null}

      {report && attendance && !noLessons && status !== 'error' ? (
        <>
          <div className={styles.metrics}>
            <Metric brand label="이번 주 수업" value={report.lesson_count} unit={classMode ? '회' : '개'} />
            <Metric label={classMode ? '반 학생' : '전체 학생'} value={report.student_count} unit="명" />
            <Metric label="이번 주 출석률" value={report.attendance_rate} unit="%" />
            <Metric
              label="과제 완료율"
              value={report.completion_rate}
              unit="%"
              delta={classMode ? null : report.completion_delta}
              low={completionLow}
            />
          </div>

          <div className={home.scroller}>
            <div className={styles.trendCard}>
              <div className={styles.chartHead}>
                <h3 className={styles.chartTitle}>학습률 추이</h3>
                <span className={styles.legend}>
                  <span className={styles.legendItem}><i className={styles.dot.brand} />학습률</span>
                  <span className={styles.legendItem}><i className={styles.dot.task} />과제 완료율</span>
                </span>
              </div>
              <TrendChart key={classId ?? 'all'} trend={report.trend} />
            </div>

            <div className={styles.attendCard} data-tall={classMode}>
              <div className={styles.chartHead}>
                <h3 className={styles.chartTitle}>이번 주 출석</h3>
                <span className={styles.chartMeta}>
                  {attendance.present + attendance.late} / {total}
                </span>
              </div>
              <div className={styles.attendBody}>
                <Donut attendance={attendance} rate={report.attendance_rate} total={total} />
                <p className={styles.attendLegend}>
                  {SLICES.filter((slice) => slice.key !== 'other' || attendance.other > 0).map((slice) => (
                    <span key={slice.key} className={styles.attendItem}>
                      <i className={styles.dot[slice.tone]} />
                      {slice.label} {attendance[slice.key]}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div className={styles.chart}>
              {classMode ? (
                <>
                  <h3 className={styles.chartTitle}>{summaryName ? `${summaryName} 요약` : '반 요약'}</h3>
                  <div className={styles.summary}>
                    <div className={styles.summaryBlock}>
                      <p className={styles.summaryLabel}>반 평균 점수</p>
                      <p className={styles.metricValue}>
                        <span className={styles.metricNum}>{summary?.score_average ?? '—'}</span>
                        {summary?.score_average != null ? <span className={styles.metricUnit}>점</span> : null}
                        <Delta value={summary?.score_delta ?? null} unit="점" />
                      </p>
                    </div>
                    <div className={styles.summaryBlock}>
                      <p className={styles.barLabel}>
                        <span className={styles.summaryLabel}>과제 완료율</span>
                        <span className={styles.barRate} data-low={completionLow}>
                          {report.completion_rate == null ? '—' : `${report.completion_rate}%`}
                        </span>
                      </p>
                      <Progress value={report.completion_rate} low={completionLow} />
                      {summary?.completion_note ? <p className={styles.summaryNote}>{summary.completion_note}</p> : null}
                    </div>
                    <div className={styles.summaryBlock}>
                      <p className={styles.summaryLabel}>관심이 필요한 학생</p>
                      {summary && attention.length === 0 ? (
                        <p className={styles.summaryNote}>지금은 챙겨볼 학생이 없어요.</p>
                      ) : null}
                      {attention.length > 0 ? (
                        <ul className={styles.summaryList}>
                          {(attentionOpen ? attention : attention.slice(0, 4)).map((student, index) => (
                            <li key={`${student.student_id}-${index}`} className={styles.summaryStudent}>
                              <Link href={`/students/${student.student_id}`} className={styles.summaryName}>
                                {student.student_name}
                              </Link>
                              <span className={styles.summaryReason}>{student.text}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {attention.length > 4 && !attentionOpen ? (
                        <span className={styles.summaryMore}>
                          <button type="button" className={home.textAction} onClick={() => setAttentionOpen(true)}>
                            더보기
                          </button>
                        </span>
                      ) : null}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <h3 className={styles.chartTitle}>반별 과제 완료율</h3>
                  {report.class_completion.length === 0 ? (
                    <p className={styles.chartEmpty}>이번 주 완료 기록이 없어요.</p>
                  ) : (
                    <ul className={styles.bars}>
                      {report.class_completion.map((row) => {
                        const low = row.rate != null && row.rate < 80
                        return (
                          <li key={row.class_id} className={styles.barItem}>
                            <span className={styles.barLabel}>
                              <span className={styles.barName}>{row.class_name}</span>
                              <span className={styles.barRate} data-low={low}>{row.rate}%</span>
                            </span>
                            <Progress value={row.rate} low={low} />
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      ) : null}
    </section>
  )
}
