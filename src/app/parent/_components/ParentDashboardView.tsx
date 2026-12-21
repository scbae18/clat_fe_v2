'use client'

import { useMemo, useState, type ReactNode } from 'react'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import type { ParentDashboardData } from '@/services/parentDashboard'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { colors } from '@/styles/tokens/colors'
import { isCoreAttendanceLabel } from '@/lib/attendanceLabels'
import * as styles from '../[token]/parentDashboard.css'

function formatKoreanDate(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return format(d, 'M월 d일 (E)', { locale: ko })
}

function formatLessonHeading(dateStr: string) {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return `${dateStr} 수업 결과`
  return `${format(d, 'M월 d일', { locale: ko })} 수업 결과`
}

function scoreNameAndValue(name: string, value: string) {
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

function tutorialIncomplete(data: ParentDashboardData): ParentDashboardData['incomplete_items'] {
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

function tutorialRecent(data: ParentDashboardData): ParentDashboardData['recent_lessons'] {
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

function BookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.333 5.833A2.5 2.5 0 0 1 5.833 3.333H9.167a2.5 2.5 0 0 1 2.5 2.5v10H5.833a2.5 2.5 0 0 1-2.5-2.5V5.833Z"
        fill={colors.primary400}
      />
      <path
        d="M16.667 5.833A2.5 2.5 0 0 0 14.167 3.333h-3.334a2.5 2.5 0 0 0-2.5 2.5v10h5.834a2.5 2.5 0 0 0 2.5-2.5V5.833Z"
        fill={colors.primary400}
      />
    </svg>
  )
}

function CheckCircleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="9" fill={colors.primary400} />
      <path
        d="m12.684 6.676-4.39 4.457L5.92 8.75"
        stroke={colors.white}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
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

function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill={colors.primary400} />
      <path
        d="M10 5.833v4.583l2.917 1.667"
        stroke={colors.white}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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
    <div className={embed ? styles.frameEmbed : styles.frame}>
      <div className={embed ? styles.topHaloEmbed : styles.topHalo} />
      {onBack ? (
        <button type="button" className={styles.backButton} onClick={onBack} aria-label="지난 수업 목록">
          <ArrowLeftIcon className={styles.icon16} />
        </button>
      ) : null}
      {header}
      <p className={styles.greet}>{`${data.student_name} 학부모님 안녕하세요`}</p>
      <div className={styles.classBadge}>{data.class_name}</div>
      <h1 className={styles.title} data-tour={embed ? undefined : 'parent-title'}>
        {formatLessonHeading(data.lesson_date)}
      </h1>

      <div className={styles.stack}>
        <section className={styles.card} data-tour={embed ? undefined : 'parent-summary'}>
          <div className={styles.cardHead}>
            <span className={styles.cardHeadIcon}>
              <BookIcon />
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

        <section
          className={`${styles.card} ${styles.feedbackCard}`}
          data-tour={embed ? 'alimtalk-feedback' : 'parent-feedback'}
        >
          {memoEditor}
          {feedbackExtra ? (
            <div className={styles.feedbackHead}>
              <div className={styles.cardHeadInline}>
                <span className={styles.cardHeadIcon}>
                  <BookIcon />
                </span>
                <span className={styles.cardHeadText}>선생님 피드백</span>
              </div>
              {feedbackExtra}
            </div>
          ) : (
            <div className={styles.cardHead}>
              <span className={styles.cardHeadIcon}>
                <BookIcon />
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

        {lookup ? null : (
        <section className={styles.card} data-tour={embed ? 'alimtalk-incomplete' : 'parent-incomplete'}>
          <div className={styles.cardHead}>
            <span className={styles.cardHeadIcon}>
              <CheckCircleIcon />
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
        )}

        {lookup ? null : (
        <section
          className={`${styles.card} ${styles.recentCard}`}
          data-tour={embed ? 'alimtalk-recent' : 'parent-recent'}
        >
          <div className={styles.cardHead}>
            <span className={styles.cardHeadIcon}>
              <ClockIcon />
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
        )}
      </div>
    </div>
  )
}
