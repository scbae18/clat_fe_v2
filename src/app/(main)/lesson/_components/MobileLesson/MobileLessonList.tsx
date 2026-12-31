'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { addDays, addMonths, addWeeks, format, isSameDay, isSameMonth, startOfMonth, startOfWeek } from 'date-fns'
import { ko } from 'date-fns/locale'
import { MobileDialog, MobileIcon, MobileSheet, ProfileAvatarButton } from '@/components/mobile/MobileUi'
import {
  MobileAppBar,
  MobileBadge,
  MobileIconButton,
  MobileMeta,
  MobileProgress,
  MobileSmallButton,
} from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import type { useLessonList } from '@/hooks/lesson/useLessonList'
import { formatCompletionRatePercent } from '@/lib/completionRate'
import { formatParentMessageDate } from '@/lib/formatLessonDate'
import type { LessonSummary } from '@/services/lesson'
import AddLessonModal from '../AddLessonModal/AddLessonModal'
import LessonDayEvents from '../LessonDayEvents/LessonDayEvents'
import * as styles from './MobileLessonList.css'

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일']
const STATUS_LABEL = { done: '입력 완료', progress: '입력 중' } as const

const keyOf = (date: Date) => format(date, 'yyyy-MM-dd')

function dayStatus(lessons: LessonSummary[] = []): keyof typeof STATUS_LABEL | null {
  if (lessons.length === 0) return null
  if (lessons.every((lesson) => lesson.progress_rate === 1)) return 'done'
  return lessons.some((lesson) => lesson.lesson_record_id !== null) ? 'progress' : null
}

function DateSheet({
  selected,
  onSelect,
  onClose,
}: {
  selected: Date
  onSelect: (date: Date) => void
  onClose: () => void
}) {
  const [month, setMonth] = useState(() => startOfMonth(selected))
  const start = startOfWeek(month, { weekStartsOn: 1 })
  const today = new Date()
  return (
    <MobileSheet open onClose={onClose} label="날짜 선택" title="날짜 선택" gap="md">
      <div className={styles.calHead}>
        <MobileIconButton icon="chevron-left" label="이전 달" onClick={() => setMonth(addMonths(month, -1))} />
        <span className={styles.heading}>{format(month, 'yyyy년 M월')}</span>
        <MobileIconButton icon="chevron-right" label="다음 달" onClick={() => setMonth(addMonths(month, 1))} />
      </div>
      <div className={styles.calGrid}>
        {WEEKDAYS.map((name) => (
          <span key={name} className={styles.calWeekday}>
            {name}
          </span>
        ))}
        {Array.from({ length: 42 }, (_, index) => {
          const date = addDays(start, index)
          return (
            <button
              key={keyOf(date)}
              type="button"
              className={styles.calCell}
              aria-pressed={isSameDay(date, selected)}
              aria-label={format(date, 'M월 d일')}
              data-sunday={date.getDay() === 0}
              data-out={!isSameMonth(date, month)}
              data-today={isSameDay(date, today)}
              onClick={() => {
                onSelect(date)
                onClose()
              }}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>
    </MobileSheet>
  )
}

interface Props {
  list: ReturnType<typeof useLessonList>
  selectedDate: Date
  onSelect: (date: Date) => void
}

export default function MobileLessonList({ list, selectedDate, onSelect }: Props) {
  const router = useRouter()
  const [adding, setAdding] = useState(false)
  const [picking, setPicking] = useState(false)
  const stripRef = useRef<HTMLDivElement>(null)
  const { selectedDateKey, weekStart, lessons } = list

  useLayoutEffect(() => {
    const strip = stripRef.current
    const active = strip?.querySelector<HTMLElement>('[aria-pressed="true"]')
    if (!strip || !active) return
    const offset = active.getBoundingClientRect().left - strip.getBoundingClientRect().left
    strip.scrollLeft += offset - (strip.clientWidth - active.offsetWidth) / 2
  }, [selectedDateKey])

  const today = new Date()
  const days = Array.from({ length: 21 }, (_, index) => addDays(weekStart, index - 7))
  const doneCount = lessons.filter((lesson) => lesson.progress_rate >= 1).length
  const monthLabel = format(selectedDate, 'yyyy년 M월')

  return (
    <div className={kit.page}>
      <MobileAppBar title="수업 입력">
        <ProfileAvatarButton tone="brand" />
      </MobileAppBar>
      <div className={styles.body}>
        <section className={styles.picker} aria-label="날짜 선택">
          <div className={styles.pickerHead}>
            <button
              type="button"
              className={styles.month}
              aria-haspopup="dialog"
              aria-label={`${monthLabel} 날짜 선택`}
              onClick={() => setPicking(true)}
            >
              {monthLabel}
              <MobileIcon name="chevron-down" size={16} />
            </button>
            <div className={styles.weekNav}>
              <MobileIconButton icon="chevron-left" label="이전 주" onClick={() => onSelect(addWeeks(selectedDate, -1))} />
              <MobileIconButton icon="chevron-right" label="다음 주" onClick={() => onSelect(addWeeks(selectedDate, 1))} />
            </div>
            <MobileSmallButton tone="outline" onClick={() => onSelect(new Date())}>
              오늘
            </MobileSmallButton>
          </div>
          <div ref={stripRef} className={styles.strip}>
            {days.map((date) => {
              const key = keyOf(date)
              const status = dayStatus(list.weekLessons[key])
              return (
                <button
                  key={key}
                  type="button"
                  className={styles.day}
                  aria-pressed={key === selectedDateKey}
                  aria-label={`${format(date, 'M월 d일 EEEE', { locale: ko })}${status ? `, ${STATUS_LABEL[status]}` : ''}`}
                  data-tour={isSameDay(date, today) ? 'lesson-today' : undefined}
                  onClick={() => onSelect(date)}
                >
                  <span className={styles.weekday}>{format(date, 'E', { locale: ko })}</span>
                  <span className={styles.dayNum}>{date.getDate()}</span>
                  <span className={styles.dot}>{status ? <MobileIcon name={`dot-${status}`} size={4} /> : null}</span>
                </button>
              )
            })}
          </div>
        </section>

        <LessonDayEvents key={selectedDateKey} date={selectedDateKey} mobile />

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <div className={styles.headingRow}>
              <h2 className={styles.heading}>{format(selectedDate, 'M월 d일 (E)', { locale: ko })} 수업</h2>
              <span className={styles.count}>{lessons.length}개</span>
            </div>
            <p className={styles.sub}>
              {list.isLoadingLessons
                ? '수업을 불러오는 중이에요.'
                : lessons.length === 0
                  ? '이 날은 예정된 수업이 없어요.'
                  : `입력 완료 ${doneCount}개, 남은 수업 ${lessons.length - doneCount}개`}
            </p>
          </div>
          {lessons.map((lesson) => {
            const recordId = lesson.lesson_record_id ?? lesson.id ?? null
            const percent = formatCompletionRatePercent(lesson.progress_rate)
            const inputCount = lesson.input_count ?? Math.round(lesson.total_students * lesson.progress_rate)
            const done = recordId != null && lesson.progress_rate >= 1
            return (
              <article
                key={recordId != null ? `${lesson.is_adhoc ? 'adhoc' : 'scheduled'}-${recordId}` : `pending-${lesson.class_id}`}
                className={styles.card}
              >
                <div className={styles.cardTop}>
                  <h3 className={styles.cardTitle}>{lesson.class_name}</h3>
                  {lesson.alimtalk_sent ? (
                    <MobileBadge tone="success">
                      {lesson.alimtalk_delivery_mode === 'mock' ? '알림톡 보냄 (모의)' : '알림톡 보냄'}
                    </MobileBadge>
                  ) : null}
                  {recordId != null ? (
                    <MobileIconButton
                      icon="trash"
                      size={18}
                      label={`${lesson.class_name} 수업 데이터 삭제`}
                      onClick={() => list.setDeleteTarget(lesson)}
                    />
                  ) : null}
                </div>
                <MobileMeta items={[lesson.academy_name, lesson.template_name]} />
                <div className={styles.progress}>
                  <div className={styles.progressRow}>
                    <span>
                      진행률 <strong className={styles.percent}>{Math.round(percent)}%</strong>
                    </span>
                    <span>
                      {inputCount} / {lesson.total_students}명 입력
                    </span>
                  </div>
                  <MobileProgress percent={percent} done={done} />
                </div>
                <MobileSmallButton
                  full
                  tone={recordId == null ? 'primary' : done ? 'gray' : 'soft'}
                  onClick={() =>
                    router.push(
                      recordId
                        ? `/lesson/${recordId}`
                        : `/lesson/new?class_id=${lesson.class_id}&date=${selectedDateKey}&is_adhoc=false`,
                    )
                  }
                >
                  {recordId == null ? '입력하기' : done ? '기록 보기' : '이어서 입력'}
                </MobileSmallButton>
              </article>
            )
          })}
          <button type="button" className={styles.addCard} onClick={() => setAdding(true)}>
            <MobileIcon name="plus-circle" size={36} />
            <span className={styles.addCopy}>
              다른 수업 추가
              <span className={styles.addText}>{'오늘 일정에 없는 반의\n수업을 입력할 수 있어요'}</span>
            </span>
          </button>
        </section>
      </div>

      {picking ? <DateSheet selected={selectedDate} onSelect={onSelect} onClose={() => setPicking(false)} /> : null}
      <AddLessonModal
        isOpen={adding}
        onClose={() => setAdding(false)}
        onConfirm={(classId) => router.push(`/lesson/new?class_id=${classId}&date=${selectedDateKey}&is_adhoc=true`)}
        selectedDate={selectedDate}
      />
      <MobileDialog
        open={list.deleteTarget != null}
        centered
        onClose={() => {
          if (!list.isDeleting) list.setDeleteTarget(null)
        }}
        onConfirm={() => void list.handleDeleteConfirm()}
        title={
          list.deleteTarget
            ? `${formatParentMessageDate(selectedDateKey)} ${list.deleteTarget.class_name} 수업을 삭제할까요?`
            : '수업을 삭제할까요?'
        }
        description="작성한 내용이 모두 사라져요."
        confirmLabel="삭제"
        tone="danger"
        busy={list.isDeleting}
      />
    </div>
  )
}
