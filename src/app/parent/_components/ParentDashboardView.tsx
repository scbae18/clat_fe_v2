'use client'

import { useMemo, useState, type ReactNode } from 'react'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import BookIcon from '@/assets/icons/dashboard/icon-book-filled.svg'
import FeedbackIcon from '@/assets/icons/dashboard/icon-feedback-filled.svg'
import CheckIcon from '@/assets/icons/dashboard/icon-check-filled.svg'
import ChartIcon from '@/assets/icons/dashboard/icon-chart-filled.svg'
import ClockIcon from '@/assets/icons/dashboard/icon-clock-filled.svg'
import CalendarIcon from '@/assets/icons/dashboard/icon-calendar-filled.svg'
import {
  DEFAULT_PARENT_DASHBOARD_SECTIONS,
  type ParentAttendanceRate,
  type ParentDashboardData,
  type ParentScoreTrend,
} from '@/services/parentDashboard'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { colors } from '@/styles/tokens/colors'
import { isCoreAttendanceLabel } from '@/lib/attendanceLabels'
import { parseLessonScoreValue } from '@/lib/lessonScore'
import * as styles from '../[token]/parentDashboard.css'

export function formatKoreanDate(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return format(d, 'M월 d일 (E)', { locale: ko })
}

export function formatLessonHeading(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return `${dateStr} 수업 결과`
  return `${format(d, 'M월 d일', { locale: ko })} 수업 결과`
}

export function scoreNameAndValue(name: string, value: string) {
  const match = /^(.*\S)\s+\(([^)]*)\)\s*$/.exec(value.trim())
  if (!match) return { name, value: value.trim() }
  const score = match[1].trim()
  const note = match[2].trim()
  if (!note || name.includes(`(${note})`)) return { name, value: score }
  return { name: `${name} (${note})`, value: score }
}

export function shiftDate(dateStr: string, days: number) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  d.setDate(d.getDate() - days)
  return format(d, 'yyyy-MM-dd')
}

export function tutorialIncomplete(data: ParentDashboardData): ParentDashboardData['incomplete_items'] {
  return [
    {
      item_name: '오답노트',
      note: null,
      lesson_date: shiftDate(data.lesson_date, 7),
      class_name: data.class_name,
      template_name: '',
    },
    {
      item_name: '단어 시험',
      note: null,
      lesson_date: shiftDate(data.lesson_date, 14),
      class_name: data.class_name,
      template_name: '',
    },
  ]
}

export function tutorialRecent(data: ParentDashboardData): ParentDashboardData['recent_lessons'] {
  return [
    {
      lesson_date: shiftDate(data.lesson_date, 7),
      class_name: data.class_name,
      template_name: '',
      attendance: '출석',
      scores: [{ item_name: '단원평가', value: '90' }],
    },
    {
      lesson_date: shiftDate(data.lesson_date, 14),
      class_name: data.class_name,
      template_name: '',
      attendance: '지각',
      scores: [{ item_name: '단원평가', value: '80' }],
    },
  ]
}

function SparkleIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M6 1.2 6.7 4.3 9.8 5 6.7 5.7 6 8.8 5.3 5.7 2.2 5 5.3 4.3 6 1.2Z"
        fill={colors.primary400}
      />
    </svg>
  )
}

export function trendPercent(point: ParentScoreTrend['points'][number]) {
  if (point.percent != null) return point.percent
  return parseLessonScoreValue(point.value)?.percent ?? null
}

function ScoreTrendCard({ trend }: { trend: ParentScoreTrend }) {
  const points = trend.points.filter((point) => trendPercent(point) != null)
  const width = 300
  const height = 150
  const padX = 18
  const padTop = 18
  const padBottom = 28
  const plotW = width - padX * 2
  const plotH = height - padTop - padBottom
  const coords = points.map((point, index) => {
    const percent = Math.max(0, Math.min(100, trendPercent(point) ?? 0))
    const x = points.length === 1 ? width / 2 : padX + (plotW * index) / (points.length - 1)
    const y = padTop + plotH - (percent / 100) * plotH
    return { x, y, point }
  })
  const line = coords.map((coord) => `${coord.x},${coord.y}`).join(' ')

  return (
    <section className={styles.card}>
      <div className={styles.cardHead}>
        <span className={styles.cardHeadIcon}>
          <ChartIcon className={styles.icon20} />
        </span>
        <span className={styles.cardHeadText}>점수 추이</span>
      </div>
      <p className={styles.trendSummary}>{trend.summary}</p>
      {coords.length > 0 ? (
        <svg className={styles.chart} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="점수 추이">
          <polyline
            points={line}
            fill="none"
            stroke={colors.primary500}
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {coords.map((coord, index) => {
            const last = index === coords.length - 1
            return (
            <g key={`${coord.point.lesson_date}-${coord.point.value}`}>
              <circle cx={coord.x} cy={coord.y} r="3.5" fill={colors.primary500} />
              <text
                x={coord.x}
                y={coord.y - 8}
                textAnchor="middle"
                fontSize="12"
                fontWeight={last ? 700 : 500}
                fill={last ? colors.primary500 : colors.gray500}
              >
                {coord.point.earned}
              </text>
              <text
                x={coord.x}
                y={height - 8}
                textAnchor="middle"
                fontSize="12"
                fontWeight={500}
                fill={last ? colors.gray900 : colors.gray500}
              >
                {format(new Date(coord.point.lesson_date), 'M/d')}
              </text>
            </g>
            )
          })}
        </svg>
      ) : (
        <p className={styles.emptyCardLine}>아직 점수 기록이 없어요.</p>
      )}
    </section>
  )
}

function AttendanceRateCard({ rate }: { rate: ParentAttendanceRate }) {
  const percent = rate.percent
  return (
    <section className={styles.card}>
      <div className={styles.cardHead}>
        <span className={styles.cardHeadIcon}>
          <CalendarIcon className={styles.icon20} />
        </span>
        <span className={styles.cardHeadText}>출석률</span>
      </div>
      {percent == null ? (
        <p className={styles.emptyCardLine}>아직 출결 기록이 없어요.</p>
      ) : (
        <>
          <div className={styles.attendValue}>
            <span className={styles.attendPercent}>{percent}%</span>
            <span className={styles.attendCaption}>
              이번 달 {rate.total_count}번 중 {rate.attended_count}번 출석
            </span>
          </div>
          <div className={styles.attendTrack}>
            <div className={styles.attendFill} style={{ width: `${percent}%` }} />
          </div>
        </>
      )}
    </section>
  )
}

function feedbackText(data: ParentDashboardData) {
  if (data.ai_feedback) return data.ai_feedback
  if (data.ai_feedback_status === 'pending') return '피드백을 준비 중이에요.'
  if (data.ai_feedback_status === 'failed') return '피드백을 불러오지 못했어요.'
  return '아직 피드백이 없어요.'
}

interface ParentDashboardViewProps {
  data: ParentDashboardData
  embed?: boolean
  feedbackExtra?: ReactNode
  feedbackBody?: ReactNode
  feedbackContent?: ReactNode
  memoEditor?: ReactNode
  onEditFeedback?: () => void
  header?: ReactNode
  lookup?: boolean
  onBack?: () => void
  figmaHero?: boolean
}

export default function ParentDashboardView({
  data,
  embed = false,
  feedbackExtra,
  feedbackBody,
  feedbackContent,
  memoEditor,
  onEditFeedback,
  header,
  lookup = false,
  onBack,
  figmaHero = false,
}: ParentDashboardViewProps) {
  const tour = useTutorial()
  const [showAllIncomplete, setShowAllIncomplete] = useState(false)
  const showTutorialSamples = tour.status === 'in_progress'
  const incompleteItems =
    (data.incomplete_items ?? []).length > 0 || !showTutorialSamples
      ? (data.incomplete_items ?? [])
      : tutorialIncomplete(data)
  const recentLessons =
    (data.recent_lessons ?? []).length > 0 || !showTutorialSamples
      ? (data.recent_lessons ?? [])
      : tutorialRecent(data)
  const sections =
    data.dashboard_layout?.sections?.length === DEFAULT_PARENT_DASHBOARD_SECTIONS.length
      ? data.dashboard_layout.sections
      : DEFAULT_PARENT_DASHBOARD_SECTIONS
  const incompletePreviewLimit = 4
  const visibleIncomplete = showAllIncomplete
    ? incompleteItems
    : incompleteItems.slice(0, incompletePreviewLimit)
  const hasMoreIncomplete = incompleteItems.length > incompletePreviewLimit

  const scoreLabel = useMemo(() => {
    const first = data.lesson_summary.scores?.[0]
    if (!first) return '-'
    return `${first.value || '-'}`
  }, [data])

  const summaryRows = useMemo(() => {
    const rows: Array<{ label: string; value: string }> = []
    rows.push({ label: '출결', value: data.lesson_summary.attendance ?? '-' })
    for (const score of data.lesson_summary.scores) {
      const shown = scoreNameAndValue(score.name || '단원평가', score.value || '-')
      rows.push({
        label: shown.name,
        value: shown.value || '-',
      })
    }
    for (const extra of data.lesson_summary.extra_items) {
      rows.push({
        label: extra.name || '-',
        value: extra.value || '-',
      })
    }
    return rows
  }, [data])

  return (
    <div className={figmaHero ? styles.frameEmbedFigma : embed ? styles.frameEmbed : styles.frame}>
      <div className={embed || figmaHero ? styles.topHaloEmbed : styles.topHalo} />
      {onBack ? (
        <button type="button" className={styles.backButton} onClick={onBack} aria-label="지난 수업 목록">
          <ArrowLeftIcon className={styles.icon16} />
        </button>
      ) : null}
      {header}
      {figmaHero ? (
        <div className={styles.heroFigma}>
          <p className={styles.greetFigma}>
            {`${data.student_name} 학부모님 안녕하세요`}
            <br />
            {`${data.academy_name} ${data.class_name} 수업 결과입니다.`}
          </p>
          <h1 className={styles.titleFigma}>{formatLessonHeading(data.lesson_date)}</h1>
        </div>
      ) : (
        <>
          <p className={styles.greet}>{`${data.student_name} 학부모님 안녕하세요`}</p>
          <div className={styles.classBadge}>{data.class_name}</div>
          <h1 className={styles.title} data-tour={embed ? undefined : 'parent-title'}>
            {formatLessonHeading(data.lesson_date)}
          </h1>
        </>
      )}

      <div className={styles.stack}>
        <section className={styles.card} data-tour={embed ? undefined : 'parent-summary'}>
          <div className={styles.cardHead}>
            <span className={styles.cardHeadIcon}>
              <BookIcon className={styles.icon20} />
            </span>
            <span className={styles.cardHeadText}>오늘 수업 요약</span>
          </div>
          {summaryRows.length > 0 ? (
            summaryRows.map((row, idx) => (
              <div
                className={`${styles.summaryRow}${idx === summaryRows.length - 1 ? ` ${styles.summaryRowLast}` : ''}`}
                key={`${row.label}-${idx}`}
              >
                <span>{row.label}</span>
                <span className={styles.summaryVal}>{row.value}</span>
              </div>
            ))
          ) : (
            <>
              <div className={styles.summaryRow}>
                <span>출결</span>
                <span className={styles.summaryVal}>{data.lesson_summary.attendance ?? '-'}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>단원평가</span>
                <span className={styles.summaryVal}>{scoreLabel}</span>
              </div>
            </>
          )}
        </section>

        {sections.map((section) => {
          if (!section.enabled) return null
          if (section.id === 'feedback') {
            return (
        <section
          key="feedback"
          className={`${styles.card} ${styles.feedbackCard}`}
          data-tour={embed ? 'alimtalk-feedback' : 'parent-feedback'}
        >
          {memoEditor}
          {feedbackExtra ? (
            <div className={styles.feedbackHead}>
              <div className={styles.cardHeadInline}>
                <span className={styles.cardHeadIcon}>
                  <FeedbackIcon className={styles.icon20} />
                </span>
                <span className={styles.cardHeadText}>선생님 피드백</span>
              </div>
              {feedbackExtra}
            </div>
          ) : (
            <div className={styles.cardHead}>
              <span className={styles.cardHeadIcon}>
                <FeedbackIcon className={styles.icon20} />
              </span>
              <span className={styles.cardHeadText}>선생님 피드백</span>
            </div>
          )}
          {feedbackBody ??
            (onEditFeedback ? (
              <button type="button" className={styles.feedbackField} onClick={onEditFeedback}>
                {feedbackContent ?? <span className={styles.feedbackText}>{feedbackText(data)}</span>}
                <span className={styles.feedbackEditMark}>눌러서 수정</span>
              </button>
            ) : (
              feedbackContent ?? <p className={styles.feedbackText}>{feedbackText(data)}</p>
            ))}
          {!feedbackBody && data.show_ai_label ? (
            <p className={styles.aiHint}>
              <SparkleIcon />
              AI가 작성하고 선생님이 확인한 피드백이에요
            </p>
          ) : null}
        </section>
            )
          }
          if (section.id === 'incomplete') {
            if (lookup) return null
            return (
        <section key="incomplete" className={styles.card} data-tour={embed ? 'alimtalk-incomplete' : 'parent-incomplete'}>
          <div className={styles.cardHead}>
            <span className={styles.cardHeadIcon}>
              <CheckIcon className={styles.icon20} />
            </span>
            <span className={styles.cardHeadText}>미완료 항목</span>
          </div>
          <div className={styles.todoList}>
            {visibleIncomplete.map((it, idx) => (
              <div
                key={`${it.lesson_date}-${it.class_name}-${it.item_name}-${idx}`}
                className={styles.todoItem}
              >
                <span className={styles.todoMain}>
                  <span className={styles.todoHomework}>{it.item_name}</span>
                  {it.note ? <span className={styles.todoNote}>{it.note}</span> : null}
                </span>
                <div className={styles.todoTags}>
                  <span className={styles.todoClassBlue}>{it.class_name}</span>
                  <span className={styles.todoTemplateGreen}>
                    {formatKoreanDate(it.lesson_date)}
                  </span>
                </div>
              </div>
            ))}
            {incompleteItems.length === 0 ? (
              <div className={styles.todoItem}>
                <span className={styles.todoName}>미완료 항목이 없어요.</span>
              </div>
            ) : null}
            {hasMoreIncomplete ? (
              <button
                type="button"
                className={styles.moreButton}
                onClick={() => setShowAllIncomplete((v) => !v)}
              >
                {showAllIncomplete ? '접기' : '더보기'}
              </button>
            ) : null}
          </div>
        </section>
            )
          }
          if (section.id === 'recent') {
            if (lookup) return null
            return (
        <section
          key="recent"
          className={`${styles.card} ${styles.recentCard}`}
          data-tour={embed ? 'alimtalk-recent' : 'parent-recent'}
        >
          <div className={styles.cardHead}>
            <span className={styles.cardHeadIcon}>
              <ClockIcon className={styles.icon20} />
            </span>
            <span className={styles.cardHeadText}>최근 수업 이력</span>
          </div>
          <div className={styles.timeline}>
            <div className={styles.timelineRail} />
            {recentLessons.map((r, idx) => (
              <div key={`${r.lesson_date}-${r.class_name}-${idx}`} style={{ position: 'relative' }}>
                <div className={styles.recentDate}>{formatKoreanDate(r.lesson_date)}</div>
                <div className={styles.recentRow}>
                  <span className={styles.recentClass}>{r.class_name}</span>
                  {r.attendance ? (
                    <span
                      className={
                        isCoreAttendanceLabel(r.attendance) ? styles.recentAttend : styles.recentScore
                      }
                    >
                      {r.attendance}
                    </span>
                  ) : null}
                  {r.scores.map((score) => {
                    const shown = scoreNameAndValue(score.item_name, score.value)
                    const text = [shown.name, shown.value].filter(Boolean).join(' ')
                    return (
                      <span key={`${score.item_name}-${score.value}`} className={styles.recentScore}>
                        {text}
                      </span>
                    )
                  })}
                </div>
              </div>
            ))}
            {(data.recent_lessons ?? []).length === 0 ? (
              <div className={styles.recentDate}>최근 수업 이력이 없어요.</div>
            ) : null}
          </div>
        </section>
            )
          }
          if (section.id === 'score_trend') {
            return (
              <ScoreTrendCard
                key="score_trend"
                trend={
                  data.score_trend ?? {
                    item_name: null,
                    summary: '아직 점수 기록이 없어요.',
                    points: [],
                  }
                }
              />
            )
          }
          if (section.id === 'attendance_rate') {
            return (
              <AttendanceRateCard
                key="attendance_rate"
                rate={
                  data.attendance_rate ?? {
                    percent: null,
                    attended_count: 0,
                    total_count: 0,
                    month: '',
                  }
                }
              />
            )
          }
          return null
        })}
      </div>
    </div>
  )
}
