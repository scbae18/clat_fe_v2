'use client'

import { useState, type ReactNode } from 'react'
import { differenceInCalendarDays, format } from 'date-fns'
import {
  formatKoreanDate,
  formatLessonHeading,
  scoreNameAndValue,
  trendPercent,
  tutorialIncomplete,
  tutorialRecent,
} from '@/app/parent/_components/ParentDashboardView'
import { SENSITIVE_INFO_NOTICE } from '@/components/legal/SensitiveInfoNotice'
import { MobileIcon } from '@/components/mobile/MobileUi'
import {
  MobileAppBar,
  MobileBadge,
  MobileGrowText,
  MobileNotice,
  MobilePillButton,
  MobileProgress,
  MobileSmallButton,
  MobileTextButton,
} from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import useToast from '@/hooks/useToast'
import { lessonService, type ParentPreviewResult } from '@/services/lesson'
import { DEFAULT_PARENT_DASHBOARD_SECTIONS, type ParentScoreTrend } from '@/services/parentDashboard'
import { colors } from '@/styles/tokens/colors'
import * as styles from './MobileAlimtalk.css'

function Card({
  icon,
  title,
  side = <span className={styles.caption}>수업 입력에서 바뀌어요</span>,
  edit = false,
  tour,
  children,
}: {
  icon: string
  title: string
  side?: ReactNode
  edit?: boolean
  tour?: string
  children: ReactNode
}) {
  return (
    <section className={styles.card} data-edit={edit} data-tour={tour}>
      <div className={styles.cardHead}>
        <h2 className={styles.cardTitle}>
          <MobileIcon name={icon} size={20} />
          {title}
        </h2>
        {side}
      </div>
      {children}
    </section>
  )
}

export function TrendChart({ trend }: { trend: ParentScoreTrend }) {
  const points = trend.points.filter((point) => trendPercent(point) != null)
  if (points.length === 0) return <p className={styles.line}>아직 점수 기록이 없어요.</p>
  const width = 318
  const height = 148
  const base = 120
  const values = points.map((point) => trendPercent(point) ?? 0)
  const low = Math.max(0, Math.min(...values) - 15)
  const high = Math.max(...values, low + 20)
  const coords = points.map((point, index) => ({
    point,
    x: points.length === 1 ? width / 2 : 18 + ((width - 36) * index) / (points.length - 1),
    y: 108 - ((values[index] - low) / (high - low)) * 76,
  }))
  const line = coords.map(({ x, y }) => `${x},${y}`).join(' ')
  const step = Math.ceil(points.length / 6)
  return (
    <svg className={styles.chart} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="점수 추이">
      <polygon points={`${coords[0].x},${base} ${line} ${coords[coords.length - 1].x},${base}`} fill={colors.primary50} />
      {[24, 66, 108].map((y) => (
        <line key={y} x1={0} x2={width} y1={y} y2={y} stroke={colors.disabledBg} />
      ))}
      <polyline points={line} fill="none" stroke={colors.primary500} strokeWidth={2} strokeLinejoin="round" />
      {coords.map(({ x, y, point }, index) => {
        const last = index === coords.length - 1
        const labelled = (coords.length - 1 - index) % step === 0
        return (
          <g key={`${point.lesson_date}-${index}`}>
            <circle cx={x} cy={y} r={last ? 5 : 4} fill={last ? colors.primary500 : colors.white} stroke={colors.primary500} strokeWidth={2} />
            {labelled ? (
              <>
                <text x={x} y={y - 12} textAnchor="middle" fontSize={12} fontWeight={last ? 700 : 500} fill={last ? colors.primary500 : colors.gray600}>
                  {point.earned}
                </text>
                <text x={x} y={144} textAnchor="middle" fontSize={12} fontWeight={last ? 700 : 500} fill={last ? colors.gray900 : colors.gray600}>
                  {format(new Date(point.lesson_date), 'M/d')}
                </text>
              </>
            ) : null}
          </g>
        )
      })}
    </svg>
  )
}

interface Props {
  lessonId: number
  studentId: number
  studentName: string
  preview: ParentPreviewResult | null
  loading: boolean
  regenerating: boolean
  seen: number
  total: number
  hasNext: boolean
  onRegenerate: () => void
  onSaved: (preview: ParentPreviewResult) => void
  onBack: () => void
  onNext: () => void
}

export default function MobileDashboardEditor(props: Props) {
  const { lessonId, studentId, onSaved } = props
  const preview = props.preview?.student_id === studentId ? props.preview : null
  const tour = useTutorial()
  const { success, error } = useToast()
  const [draft, setDraft] = useState<string | null>(null)
  const [note, setNote] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [showAll, setShowAll] = useState(false)

  const saved = preview?.ai_feedback ?? ''
  const text = draft ?? saved
  const dirty = draft != null && draft !== saved
  const mode = preview?.feedback_mode ?? 'AUTO'
  const pending = preview?.ai_feedback_status === 'pending'
  const savedNote = preview?.teacher_note ?? ''
  const noteDirty = note != null && note.trim() !== savedNote.trim()

  const save = async (body: { ai_feedback?: string; teacher_note?: string }, ok: string, fail: string) => {
    setSaving(true)
    try {
      onSaved(await lessonService.saveParentPreview(lessonId, studentId, body))
      success(ok)
      return true
    } catch {
      error(fail)
      return false
    } finally {
      setSaving(false)
    }
  }
  const saveText = async () => {
    if (!dirty) return true
    const ok = await save({ ai_feedback: text }, '피드백을 저장했어요.', '피드백을 저장하지 못했어요.')
    if (ok) setDraft(null)
    return ok
  }
  const saveNote = async () => {
    if (!noteDirty || note == null) {
      setNote(null)
      return true
    }
    const ok = await save(
      { teacher_note: note },
      note.trim() ? '메모를 다듬고 있어요.' : '메모를 저장했어요.',
      '메모를 저장하지 못했어요.',
    )
    if (ok) setNote(null)
    return ok
  }
  const leave = async (go: () => void) => {
    if (saving) return
    if ((await saveText()) && (await saveNote())) go()
  }

  const renderBody = (data: ParentPreviewResult) => {
    const samples = tour.status === 'in_progress'
    const incomplete = data.incomplete_items?.length || !samples ? (data.incomplete_items ?? []) : tutorialIncomplete(data)
    const recent = data.recent_lessons?.length || !samples ? (data.recent_lessons ?? []) : tutorialRecent(data)
    const sections =
      data.dashboard_layout?.sections?.length === DEFAULT_PARENT_DASHBOARD_SECTIONS.length
        ? data.dashboard_layout.sections
        : DEFAULT_PARENT_DASHBOARD_SECTIONS
    const editable = sections.some((section) => section.id === 'feedback' && section.enabled)
    const summary = [
      { name: '출결', value: data.lesson_summary.attendance ?? '-' },
      ...data.lesson_summary.scores.map((score) => scoreNameAndValue(score.name || '단원평가', score.value || '-')),
      ...data.lesson_summary.extra_items.map((extra) => ({ name: extra.name || '-', value: extra.value || '-' })),
    ]
    const placeholder = pending
      ? '피드백을 준비 중이에요.'
      : data.ai_feedback_status === 'failed'
        ? '피드백을 불러오지 못했어요.'
        : '아직 피드백이 없어요.'

    return (
      <div className={styles.editBody}>
        <div className={styles.hello}>
          <p className={styles.helloTitle}>{`${data.class_name}, ${formatLessonHeading(data.lesson_date)}`}</p>
          <p className={styles.sub}>
            {editable
              ? '학부모와 학생에게 보이는 대시보드예요.\n파란 테두리 칸은 수정이 가능해요.'
              : '학부모와 학생에게 보이는 대시보드예요.'}
          </p>
        </div>
        {data.stale ? (
          <MobileNotice tone="warning" title="수업 입력이 바뀌었어요">
            학부모가 볼 피드백을 다시 만들 수 있어요. 고친 글은 그대로 남아요.
          </MobileNotice>
        ) : null}
        <Card icon="dash-book" title="오늘 수업 요약">
          <ul className={styles.fixed}>
            {summary.map((row, index) => (
              <li key={index} className={styles.pair}>
                <span>{row.name}</span>
                <span className={styles.pairValue}>{row.value || '-'}</span>
              </li>
            ))}
          </ul>
        </Card>
        {sections.map((section) => {
          if (!section.enabled) return null
          if (section.id === 'feedback') {
            return (
              <Card
                key="feedback"
                icon="dash-message"
                title="선생님 피드백"
                edit
                tour="alimtalk-feedback"
                side={
                  mode !== 'MANUAL' && (data.stale || !pending) ? (
                    <MobileSmallButton
                      tone="soft"
                      compact
                      disabled={props.regenerating || saving}
                      onClick={() => {
                        setDraft(null)
                        props.onRegenerate()
                      }}
                    >
                      {props.regenerating ? '다시 쓰는 중' : 'AI로 다시 쓰기'}
                    </MobileSmallButton>
                  ) : mode !== 'MANUAL' && pending ? (
                    <span className={styles.status} data-tone="warning" role="status">
                      피드백 쓰는 중…
                    </span>
                  ) : null
                }
              >
                {mode === 'ASSIST' && note == null ? (
                  <MobileSmallButton tone="outline" compact onClick={() => setNote(savedNote)}>
                    메모로 작성하기
                  </MobileSmallButton>
                ) : null}
                {note != null ? (
                  <>
                    <MobileGrowText
                      className={styles.memo}
                      value={note}
                      placeholder="전하고 싶은 말을 편하게 적어요."
                      aria-label="선생님 메모"
                      onChange={(event) => setNote(event.target.value)}
                    />
                    <p className={styles.caption}>{SENSITIVE_INFO_NOTICE}</p>
                    <div className={styles.summaryActions}>
                      <MobileTextButton muted disabled={saving} onClick={() => setNote(null)}>
                        닫기
                      </MobileTextButton>
                      <MobileSmallButton compact disabled={saving} onClick={() => void saveNote()}>
                        {saving ? '저장 중' : '다듬기'}
                      </MobileSmallButton>
                    </div>
                  </>
                ) : null}
                <MobileGrowText
                  className={styles.feedback}
                  value={text}
                  placeholder={placeholder}
                  aria-label="선생님 피드백"
                  readOnly={saving}
                  onChange={(event) => setDraft(event.target.value)}
                />
                <div className={styles.feedbackFoot}>
                  {dirty ? (
                    <MobileTextButton muted disabled={saving} onClick={() => setDraft(null)}>
                      되돌리기
                    </MobileTextButton>
                  ) : (
                    <span>{data.edited_at ? '수정함' : ''}</span>
                  )}
                  <span>{text.length}자</span>
                </div>
                {!dirty && data.show_ai_label ? (
                  <p className={styles.caption}>AI가 작성하고 선생님이 확인한 피드백이에요</p>
                ) : null}
              </Card>
            )
          }
          if (section.id === 'incomplete') {
            return (
              <Card key="incomplete" icon="dash-check" title="해야 할 것" tour="alimtalk-incomplete">
                <ul className={styles.fixed}>
                  {incomplete.length === 0 ? <li className={styles.line}>미완료 항목이 없어요.</li> : null}
                  {(showAll ? incomplete : incomplete.slice(0, 4)).map((item, index) => {
                    const date = new Date(item.lesson_date)
                    const days = differenceInCalendarDays(new Date(), date)
                    return (
                      <li key={index} className={styles.todo}>
                        <span className={styles.todoCopy}>
                          {item.item_name}
                          {item.note ? <span className={styles.caption}>{item.note}</span> : null}
                          <span className={styles.caption}>
                            {[item.class_name, days > 0 ? formatKoreanDate(item.lesson_date) : ''].filter(Boolean).join(' · ')}
                          </span>
                        </span>
                        <span className={styles.todoDate} data-late={days > 0}>
                          {days > 0 ? `${days}일 지남` : Number.isNaN(days) ? item.lesson_date : format(date, 'M월 d일')}
                        </span>
                      </li>
                    )
                  })}
                </ul>
                {incomplete.length > 4 ? (
                  <MobileTextButton muted onClick={() => setShowAll((value) => !value)}>
                    {showAll ? '접기' : '더보기'}
                  </MobileTextButton>
                ) : null}
              </Card>
            )
          }
          if (section.id === 'recent') {
            return (
              <Card key="recent" icon="clock" title="최근 수업 이력" tour="alimtalk-recent">
                <ul className={styles.fixed}>
                  {recent.length === 0 ? <li className={styles.line}>최근 수업 이력이 없어요.</li> : null}
                  {recent.map((lesson, index) => (
                    <li key={index} className={styles.recent}>
                      <span className={styles.caption}>{formatKoreanDate(lesson.lesson_date)}</span>
                      <span className={styles.recentTags}>
                        <span className={styles.seenCount}>{lesson.class_name}</span>
                        {lesson.attendance ? <MobileBadge tone="brand">{lesson.attendance}</MobileBadge> : null}
                        {lesson.scores.map((score, i) => {
                          const shown = scoreNameAndValue(score.item_name, score.value)
                          return <MobileBadge key={i}>{[shown.name, shown.value].filter(Boolean).join(' ')}</MobileBadge>
                        })}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            )
          }
          if (section.id === 'score_trend') {
            const trend = data.score_trend
            return (
              <Card key="score_trend" icon="dash-chart" title="점수 추이">
                <div className={styles.fixed}>
                  {trend ? (
                    <>
                      <p className={styles.line}>{trend.summary}</p>
                      <TrendChart trend={trend} />
                    </>
                  ) : (
                    <p className={styles.line}>아직 점수 기록이 없어요.</p>
                  )}
                </div>
              </Card>
            )
          }
          if (section.id === 'attendance_rate') {
            const rate = data.attendance_rate
            return (
              <Card key="attendance_rate" icon="dash-check" title="출석률">
                <div className={styles.fixed}>
                  {rate?.percent == null ? (
                    <p className={styles.line}>아직 출결 기록이 없어요.</p>
                  ) : (
                    <>
                      <span className={styles.rate}>{rate.percent}%</span>
                      <MobileProgress percent={rate.percent} />
                      <p className={styles.line}>{`이번 달 ${rate.total_count}번 중 ${rate.attended_count}번 출석`}</p>
                    </>
                  )}
                </div>
              </Card>
            )
          }
          return null
        })}
      </div>
    )
  }

  return (
    <>
      <MobileAppBar title={`${props.studentName} 대시보드 수정`} backIcon="back-narrow" onBack={() => void leave(props.onBack)} />
      <div className={styles.scroll}>
        {preview ? (
          renderBody(preview)
        ) : (
          <p className={kit.empty}>{props.loading ? '불러오는 중…' : '대시보드를 불러오지 못했어요.'}</p>
        )}
      </div>
      <div className={styles.footer}>
        <div className={kit.glassPanel}>
          <span className={styles.seen}>
            <span className={styles.seenCount}>
              {props.seen} / {props.total}명
            </span>
            <span className={styles.caption}>확인함</span>
          </span>
          <MobilePillButton primary disabled={saving} onClick={() => void leave(props.onNext)}>
            {saving ? '저장 중…' : props.hasNext ? '저장하고 다음 학생' : '저장하고 마치기'}
          </MobilePillButton>
        </div>
      </div>
    </>
  )
}
