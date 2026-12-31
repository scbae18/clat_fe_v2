'use client'

import { Suspense, useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import {
  addWeeks,
  subWeeks,
  format,
  addDays,
  isSameDay,
  differenceInCalendarWeeks,
} from 'date-fns'
import Text from '@/components/common/Text'
import ConfirmModal from '@/components/common/ConfirmModal'
import LessonWeekStrip, {
  type WeekDayItem,
} from './_components/LessonWeekStrip/LessonWeekStrip'
import LessonDatePicker from './_components/LessonDatePicker/LessonDatePicker'
import LessonCard from './_components/LessonCard/LessonCard'
import LessonDayEvents from './_components/LessonDayEvents/LessonDayEvents'
import AddCard from '@/components/common/AddCard'
import AddLessonModal from './_components/AddLessonModal/AddLessonModal'
import PlusCircleIcon from '@/assets/icons/icon-plus-circle.svg'
import ArrowLeftIcon from '@/assets/icons/icon-chevron-left.svg'
import ArrowRightIcon from '@/assets/icons/icon-chevron-right.svg'
import {
  pageStyle,
  pageTitleStyle,
  lessonGridStyle,
  sectionTitleStyle,
  navButtonStyle,
  weekNavStyle,
  weekNavSideStyle,
  weekNavSideEndStyle,
  weekLabelStyle,
  todayButtonStyle,
} from './lesson.css'
import { useLessonList } from '@/hooks/lesson/useLessonList'
import { formatCompletionRatePercent } from '@/lib/completionRate'
import { formatParentMessageDate } from '@/lib/formatLessonDate'
import type { LessonSummary } from '@/services/lesson'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileLessonList from './_components/MobileLesson/MobileLessonList'

const DAYS_KO = ['월', '화', '수', '목', '금', '토', '일']
type DateStatus = 'done' | 'inProgress' | 'none'

function parseDateParam(value: string | null): Date | null {
  if (!value) return null
  const parsed = new Date(`${value}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return null
  return parsed
}

function dateKey(date: Date) {
  return format(date, 'yyyy-MM-dd')
}

function lessonCardAction(
  recordId: number | null,
  progressRate: number,
): 'start' | 'continue' | 'edit' {
  if (recordId == null) return 'start'
  if (progressRate >= 1) return 'edit'
  return 'continue'
}

function getDateStatus(
  date: Date,
  weekLessons: Record<string, LessonSummary[]>,
): DateStatus {
  const key = format(date, 'yyyy-MM-dd')
  const dayLessons = weekLessons[key] ?? []
  if (dayLessons.length === 0) return 'none'
  if (dayLessons.every((l) => l.progress_rate === 1)) return 'done'
  if (dayLessons.some((l) => l.lesson_record_id !== null)) return 'inProgress'
  return 'none'
}

function buildWeekDays(
  weekStart: Date,
  weekLessons: Record<string, LessonSummary[]>,
): WeekDayItem[] {
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(weekStart, i)
    return {
      date: date.getDate(),
      day: DAYS_KO[i],
      fullDate: date,
      status: getDateStatus(date, weekLessons),
    }
  })
}

interface WeekSlideState {
  direction: -1 | 1
  outgoingDays: WeekDayItem[]
  outgoingSelectedDate: Date
}

function LessonPageContent() {
  const router = useRouter()
  const isPhone = useIsPhone()
  const searchParams = useSearchParams()
  const dateParam = searchParams.get('date')
  const initialDate = parseDateParam(dateParam) ?? new Date()
  const [currentWeek, setCurrentWeek] = useState(initialDate)
  const [selectedDate, setSelectedDate] = useState(initialDate)
  const [isAddLessonOpen, setIsAddLessonOpen] = useState(false)
  const [weekSlide, setWeekSlide] = useState<WeekSlideState | null>(null)
  const selectedDateRef = useRef(selectedDate)
  const reduceMotion = useReducedMotion()
  selectedDateRef.current = selectedDate

  const replaceDateInUrl = useCallback(
    (date: Date) => {
      const key = dateKey(date)
      if (searchParams.get('date') === key) return
      router.replace(`/lesson?date=${key}`, { scroll: false })
    },
    [router, searchParams],
  )

  useEffect(() => {
    const parsed = parseDateParam(dateParam)
    if (parsed) {
      if (!isSameDay(parsed, selectedDateRef.current)) {
        setWeekSlide(null)
        setSelectedDate(parsed)
        setCurrentWeek(parsed)
      }
      return
    }
    const today = new Date()
    setWeekSlide(null)
    setSelectedDate(today)
    setCurrentWeek(today)
    replaceDateInUrl(today)
  }, [dateParam, replaceDateInUrl])

  const list = useLessonList(selectedDate, currentWeek, { prefetchAdjacentWeeks: true })
  const isTodaySelected = isSameDay(selectedDate, new Date())
  const weekDays = useMemo(
    () => buildWeekDays(list.weekStart, list.weekLessons),
    [list.weekStart, list.weekLessons],
  )

  const applyDate = (date: Date) => {
    const weekDelta = differenceInCalendarWeeks(date, currentWeek, { weekStartsOn: 1 })
    const shouldSlide =
      weekSlide == null &&
      !reduceMotion &&
      (weekDelta === 1 || weekDelta === -1)

    if (shouldSlide) {
      setWeekSlide({
        direction: weekDelta,
        outgoingDays: weekDays,
        outgoingSelectedDate: selectedDate,
      })
    } else if (weekDelta !== 0) {
      setWeekSlide(null)
    }

    setSelectedDate(date)
    setCurrentWeek(date)
    replaceDateInUrl(date)
  }

  const selectDate = (date: Date) => {
    applyDate(date)
  }

  const shiftWeek = (delta: -1 | 1) => {
    if (weekSlide != null) return
    const nextSelected = delta < 0 ? subWeeks(selectedDate, 1) : addWeeks(selectedDate, 1)
    applyDate(nextSelected)
  }

  const goToday = () => {
    selectDate(new Date())
  }

  useEffect(() => {
    if (weekSlide == null) return
    const timeoutId = window.setTimeout(() => setWeekSlide(null), 250)
    return () => window.clearTimeout(timeoutId)
  }, [weekSlide])

  const selectedLabel = `${format(selectedDate, 'M월 d일')}(${DAYS_KO[selectedDate.getDay() === 0 ? 6 : selectedDate.getDay() - 1]}) 수업`

  if (isPhone == null) return null
  if (isPhone) {
    return (
      <MobileLessonList
        list={list}
        selectedDate={selectedDate}
        onSelect={(date) => {
          setSelectedDate(date)
          setCurrentWeek(date)
          replaceDateInUrl(date)
        }}
      />
    )
  }

  return (
    <div className={pageStyle}>
      <Text variant="display" as="h1" className={pageTitleStyle}>
        수업 입력
      </Text>

      <div className={weekNavStyle}>
        <div className={weekNavSideStyle}>
          <motion.button
            type="button"
            className={navButtonStyle}
            onClick={() => shiftWeek(-1)}
            aria-label="이전 주"
            whileTap={reduceMotion ? undefined : { scale: 0.8 }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          >
            <ArrowLeftIcon width={24} height={24} />
          </motion.button>
        </div>
        <div className={weekLabelStyle}>
          <LessonDatePicker selectedDate={selectedDate} onSelect={selectDate} />
        </div>
        <div className={weekNavSideEndStyle}>
          <button
            type="button"
            className={todayButtonStyle}
            onClick={goToday}
            disabled={isTodaySelected}
          >
            오늘
          </button>
          <motion.button
            type="button"
            className={navButtonStyle}
            onClick={() => shiftWeek(1)}
            aria-label="다음 주"
            whileTap={reduceMotion ? undefined : { scale: 0.8 }}
            transition={{ duration: 0.1, ease: 'easeOut' }}
          >
            <ArrowRightIcon width={24} height={24} />
          </motion.button>
        </div>
      </div>

      <LessonWeekStrip
        weekKey={format(list.weekStart, 'yyyy-MM-dd')}
        days={weekDays}
        selectedDate={selectedDate}
        outgoingDays={weekSlide?.outgoingDays ?? null}
        outgoingSelectedDate={weekSlide?.outgoingSelectedDate ?? null}
        direction={weekSlide?.direction ?? 1}
        onSelect={selectDate}
        onSlideComplete={() => setWeekSlide(null)}
      />

      <div className={sectionTitleStyle}>
        <Text variant="headingMd">{selectedLabel}</Text>
      </div>
      <LessonDayEvents key={dateKey(selectedDate)} date={dateKey(selectedDate)} />
      <div className={lessonGridStyle}>
        {list.lessons.map((lesson) => {
          const recordId = lesson.lesson_record_id ?? lesson.id ?? null
          const cardKey =
            recordId != null
              ? `${lesson.is_adhoc ? 'adhoc' : 'scheduled'}-${recordId}`
              : `pending-${list.selectedDateKey}-${lesson.class_id}`
          return (
            <LessonCard
              key={cardKey}
              academyName={lesson.academy_name}
              templateName={lesson.template_name ?? ''}
              className={lesson.class_name}
              progress={formatCompletionRatePercent(lesson.progress_rate)}
              totalStudents={lesson.total_students}
              inputCount={
                lesson.input_count ?? Math.round(lesson.total_students * lesson.progress_rate)
              }
              action={lessonCardAction(recordId, lesson.progress_rate)}
              alimtalkSent={lesson.alimtalk_sent ?? false}
              alimtalkDeliveryMode={lesson.alimtalk_delivery_mode ?? null}
              onDelete={recordId != null ? () => list.setDeleteTarget(lesson) : undefined}
              onClick={() => {
                if (recordId) {
                  router.push(`/lesson/${recordId}`)
                } else {
                  router.push(
                    `/lesson/new?class_id=${lesson.class_id}&date=${list.selectedDateKey}&is_adhoc=false`,
                  )
                }
              }}
            />
          )
        })}
        <AddCard
          icon={<PlusCircleIcon width={36} height={36} />}
          label="다른 수업 추가"
          description="오늘 일정에 없는 반의 수업을 입력할 수 있어요"
          onClick={() => setIsAddLessonOpen(true)}
        />
        <AddLessonModal
          isOpen={isAddLessonOpen}
          onClose={() => setIsAddLessonOpen(false)}
          onConfirm={(classId) => {
            router.push(
              `/lesson/new?class_id=${classId}&date=${list.selectedDateKey}&is_adhoc=true`,
            )
          }}
          selectedDate={selectedDate}
        />
      </div>

      <ConfirmModal
        isOpen={list.deleteTarget != null}
        onClose={() => {
          if (!list.isDeleting) list.setDeleteTarget(null)
        }}
        onConfirm={() => void list.handleDeleteConfirm()}
        title={
          list.deleteTarget
            ? `${formatParentMessageDate(list.selectedDateKey)} ${list.deleteTarget.class_name} 수업을 삭제할까요?`
            : '수업을 삭제할까요?'
        }
        descriptions={['작성한 내용이 모두 사라져요.']}
        confirmLabel="삭제"
        confirmVariant="danger"
      />
    </div>
  )
}

export default function LessonPage() {
  return (
    <Suspense>
      <LessonPageContent />
    </Suspense>
  )
}
