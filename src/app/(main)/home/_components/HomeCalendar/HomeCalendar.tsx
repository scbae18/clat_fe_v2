'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import ChevronLeftIcon from '@/assets/icons/icon-chevron-left.svg'
import ChevronRightIcon from '@/assets/icons/icon-chevron-right.svg'
import CalendarIcon from '@/assets/icons/icon-calendar.svg'
import CheckboxOnIcon from './checkbox-on.svg'
import CloseGlyph from './icon-close.svg'
import ConfirmModal from '@/components/common/ConfirmModal'
import ScheduleDateField from '@/app/(main)/lesson/[id]/_components/AlimtalkSendModal/ScheduleDateField'
import TabIndicator from '@/components/common/TabIndicator/TabIndicator'
import { tabBarMotion } from '@/components/common/TabIndicator/tabIndicator.css'
import { useTabIndicator } from '@/components/common/TabIndicator/useTabIndicator'
import { useTabPanelMotion } from '@/components/common/TabIndicator/useTabPanelMotion'
import Input from '@/components/common/Input'
import Modal from '@/components/common/Modal'
import Text from '@/components/common/Text'
import Textarea from '@/components/common/Textarea'
import { notifyCalendarEventsChanged } from '@/lib/calendarEvents'
import { compareClassName } from '@/lib/compareClassName'
import { hangulIncludes } from '@/lib/hangulSearch'
import { calendarService } from '@/services/calendar'
import { studentService } from '@/services/student'
import { CALENDAR_COLORS, type CalendarEvent, type CalendarEventColor } from '@/types/calendar'
import * as styles from './HomeCalendar.css'

const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']
const MONTH_WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일']
const VIEWS = [
  { id: 'day', label: '일' },
  { id: 'week', label: '주' },
  { id: 'month', label: '월' },
] as const

type ScheduleView = (typeof VIEWS)[number]['id']

function dateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function parseKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function schoolLine(student: { school_name: string; grade: string }): string {
  const school = student.school_name.trim()
  const grade = student.grade.trim()
  if (school && grade) return `${school} · ${grade}`
  return school || grade
}

function classLine(student: { classes: Array<{ name: string }> }): string {
  return student.classes.map((cls) => cls.name).filter(Boolean).join(', ')
}

function mondayCells(anchor: Date): Date[] {
  const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1)
  const mondayOffset = (first.getDay() + 6) % 7
  const start = new Date(anchor.getFullYear(), anchor.getMonth(), 1 - mondayOffset)
  const last = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0)
  const tail = (7 - last.getDay()) % 7
  const total = mondayOffset + last.getDate() + tail
  return Array.from({ length: total }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return date
  })
}

function startOfWeek(date: Date): Date {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const offset = (start.getDay() + 6) % 7
  start.setDate(start.getDate() - offset)
  return start
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

function longDate(date: Date): string {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`
}

function splitBody(text: string): { title: string; note: string } {
  const index = text.indexOf('\n')
  if (index < 0) return { title: text, note: '' }
  return { title: text.slice(0, index), note: text.slice(index + 1) }
}

function eventTitle(event: CalendarEvent): string {
  return splitBody(event.body).title
}

function eventNote(event: CalendarEvent): string {
  return splitBody(event.body).note
}

function audienceLabel(parts: string[]): string {
  const names = parts.map((part) => part.trim()).filter(Boolean)
  if (names.length < 3) return names.join(' ')
  return `${names[0]} ${names[1]} 외 ${names.length - 2}명`
}

function eventAudience(event: CalendarEvent): string {
  const fromField = event.audience.split('·').map((part) => part.trim()).filter(Boolean)
  if (fromField.length > 0) return audienceLabel(fromField)
  return audienceLabel([
    ...event.classes.map((row) => row.class_name),
    ...event.students.map((row) => row.student_name),
  ])
}

function shortDate(key: string): string {
  const date = parseKey(key)
  return `${date.getMonth() + 1}/${date.getDate()} (${WEEKDAY_LABELS[date.getDay()]})`
}

function targetSummary(names: string[]): string {
  if (names.length === 0) return '선택한 학생이 없어요'
  const shown = names.slice(0, 3).join(', ')
  if (names.length <= 3) return shown
  return `${shown} 외 ${names.length - 3}명`
}

export default function HomeCalendar({ onTodayOpenCount }: { onTodayOpenCount?: (count: number) => void }) {
  const today = useMemo(() => new Date(), [])
  const todayKey = dateKey(today)
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedKey, setSelectedKey] = useState(todayKey)
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [eventsReady, setEventsReady] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [body, setBody] = useState('')
  const [note, setNote] = useState('')
  const [eventDate, setEventDate] = useState(todayKey)
  const [color, setColor] = useState<CalendarEventColor>('lesson')
  const [studentIds, setStudentIds] = useState<number[]>([])
  const [classIds, setClassIds] = useState<number[]>([])
  const [students, setStudents] = useState<
    Array<{
      id: number
      name: string
      phone: string
      school_name: string
      grade: string
      classes: Array<{ id: number; name: string }>
    }>
  >([])
  const [studentQuery, setStudentQuery] = useState('')
  const [targetMode, setTargetMode] = useState<'student' | 'class'>('student')
  const { barRef: targetBarRef, ready: targetReady } = useTabIndicator(targetMode)
  const { viewTab: viewTarget, panelMotionClass: targetMotionClass } = useTabPanelMotion(targetMode)
  const [studentStatus, setStudentStatus] = useState<'idle' | 'ready' | 'error'>('idle')
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleting, setDeleting] = useState(false)
  const deletingRef = useRef(false)
  const [detailOpen, setDetailOpen] = useState(false)
  const [view, setView] = useState<ScheduleView>('month')
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), today.getDate()))
  const [popoverId, setPopoverId] = useState<number | null>(null)
  const popoverRef = useRef<HTMLDivElement>(null)
  const [formReturn, setFormReturn] = useState<'pane' | 'detail' | null>(null)

  const cells = useMemo(() => mondayCells(month), [month])
  const detailMonthCells = useMemo(() => mondayCells(cursor), [cursor])
  const weekDays = useMemo(() => {
    const start = startOfWeek(cursor)
    return Array.from({ length: 7 }, (_, index) => addDays(start, index))
  }, [cursor])
  const gridFrom = dateKey(cells[0])
  const gridTo = dateKey(cells[cells.length - 1])
  const detailFrom = dateKey(detailMonthCells[0])
  const detailTo = dateKey(detailMonthCells[detailMonthCells.length - 1])
  const weekFrom = dateKey(weekDays[0])
  const weekTo = dateKey(weekDays[6])
  const upcomingLimit = dateKey(addDays(today, 7))
  const visibleFrom = [gridFrom, todayKey, detailOpen ? (view === 'week' ? weekFrom : detailFrom) : gridFrom].sort()[0]
  const visibleTo =
    [gridTo, upcomingLimit, detailOpen ? (view === 'week' ? weekTo : detailTo) : gridTo].sort().at(-1) ?? gridTo
  const rangeFrom = visibleFrom
  const rangeTo = visibleTo

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const rows = await calendarService.list(rangeFrom, rangeTo)
        if (!cancelled) {
          setEvents(rows)
          setEventsReady(true)
          setError('')
        }
      } catch {
        if (!cancelled) setError('일정을 불러오지 못했어요.')
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [rangeFrom, rangeTo])

  useEffect(() => {
    if (!eventsReady || !onTodayOpenCount) return
    if (todayKey < rangeFrom || todayKey > rangeTo) return
    onTodayOpenCount(events.filter((event) => event.event_date === todayKey && !event.done).length)
  }, [events, eventsReady, onTodayOpenCount, rangeFrom, rangeTo, todayKey])

  useEffect(() => {
    if (popoverId == null) return
    const closeOnOutside = (event: PointerEvent) => {
      const target = event.target
      if (!(target instanceof Node)) return
      if (popoverRef.current?.contains(target)) return
      if (target instanceof Element && target.closest('[data-calendar-card]')) return
      setPopoverId(null)
    }
    document.addEventListener('pointerdown', closeOnOutside)
    return () => document.removeEventListener('pointerdown', closeOnOutside)
  }, [popoverId])

  const dotsByDate = useMemo(() => {
    const map = new Map<string, Set<CalendarEventColor>>()
    for (const event of events) {
      const tone = event.color ?? 'lesson'
      const tones = map.get(event.event_date) ?? new Set<CalendarEventColor>()
      tones.add(tone)
      map.set(event.event_date, tones)
    }
    return map
  }, [events])

  const selectedEvents = events.filter((event) => event.event_date === selectedKey).sort((a, b) => a.id - b.id)
  const selectedDone = selectedEvents.filter((event) => event.done).length
  const upcomingEvents = events
    .filter((event) => event.event_date > todayKey && event.event_date <= upcomingLimit)
    .sort((a, b) => a.event_date.localeCompare(b.event_date) || a.id - b.id)

  const shiftMonth = (delta: number) => {
    const next = new Date(month.getFullYear(), month.getMonth() + delta, 1)
    setMonth(next)
    setSelectedKey(dateKey(next))
  }

  const showFormDate = (key: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return
    const next = parseKey(key)
    setEventDate(key)
    setSelectedKey(key)
    setMonth(new Date(next.getFullYear(), next.getMonth(), 1))
  }

  const reload = async () => {
    const rows = await calendarService.list(rangeFrom, rangeTo)
    setEvents(rows)
  }

  const closeForm = () => {
    setAddOpen(false)
    setEditingId(null)
    if (formReturn === 'detail') setDetailOpen(true)
    setFormReturn(null)
  }

  const openDetail = () => {
    const anchor = parseKey(selectedKey)
    setCursor(anchor)
    setView('month')
    setPopoverId(null)
    setDetailOpen(true)
  }

  const shiftCursor = (delta: number) => {
    setPopoverId(null)
    if (view === 'month') {
      setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + delta, 1))
      return
    }
    if (view === 'week') {
      setCursor(addDays(cursor, delta * 7))
      return
    }
    setCursor(addDays(cursor, delta))
  }

  const rangeLabel = () => {
    if (view === 'month') return `${cursor.getFullYear()}년 ${cursor.getMonth() + 1}월`
    if (view === 'week') {
      const start = weekDays[0]
      const end = weekDays[6]
      const startText = `${start.getFullYear()}년 ${start.getMonth() + 1}월 ${start.getDate()}일`
      const endText =
        end.getFullYear() !== start.getFullYear()
          ? `${end.getFullYear()}년 ${end.getMonth() + 1}월 ${end.getDate()}일`
          : end.getMonth() !== start.getMonth()
            ? `${end.getMonth() + 1}월 ${end.getDate()}일`
            : `${end.getDate()}일`
      return `${startText}–${endText}`
    }
    return `${longDate(cursor)} (${WEEKDAY_LABELS[cursor.getDay()]})`
  }

  const saveEvent = async () => {
    const title = body.trim()
    const detail = formReturn === 'detail' && editingId != null ? note.trim() : ''
    const text = detail ? `${title}\n${detail}` : title
    if (!title || saving) return
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
      setFormError('날짜를 골라 주세요.')
      return
    }
    setSaving(true)
    setError('')
    setFormError('')
    try {
      if (editingId != null) {
        await calendarService.update(editingId, {
          event_date: eventDate,
          body: text,
          student_ids: studentIds,
          class_ids: classIds,
          color,
        })
      } else {
        await calendarService.create({
          event_date: eventDate,
          body: text,
          student_ids: studentIds,
          class_ids: classIds,
          color,
        })
      }
      const nextDate = eventDate
      setBody('')
      setNote('')
      setStudentIds([])
      setClassIds([])
      closeForm()
      if (nextDate.slice(0, 7) !== selectedKey.slice(0, 7)) {
        const next = parseKey(nextDate)
        setMonth(new Date(next.getFullYear(), next.getMonth(), 1))
        setSelectedKey(nextDate)
      } else {
        if (nextDate !== selectedKey) setSelectedKey(nextDate)
        await reload()
      }
      notifyCalendarEventsChanged()
    } catch {
      setFormError(editingId != null ? '일정을 수정하지 못했어요.' : '일정을 추가하지 못했어요.')
    } finally {
      setSaving(false)
    }
  }

  const loadStudents = async () => {
    if (studentStatus === 'ready') return
    try {
      const result = await studentService.getStudents()
      setStudents(
        result.data.map((student) => ({
          id: student.id,
          name: student.name,
          phone: student.phone ?? '',
          school_name: student.school_name ?? '',
          grade: student.grade ?? '',
          classes: (student.classes ?? []).map((cls) => ({ id: cls.id, name: cls.name })),
        })),
      )
      setStudentStatus('ready')
    } catch {
      setStudentStatus('error')
    }
  }

  const openAdd = async (date = todayKey, source: 'pane' | 'detail' = 'pane') => {
    setFormReturn(source)
    if (source === 'detail') setDetailOpen(false)
    setEditingId(null)
    setEventDate(date)
    setColor('lesson')
    setBody('')
    setNote('')
    setStudentIds([])
    setClassIds([])
    setStudentQuery('')
    setTargetMode('student')
    setFormError('')
    setAddOpen(true)
    await loadStudents()
  }

  const openEdit = async (event: CalendarEvent, source: 'pane' | 'detail' = 'pane') => {
    setFormReturn(source)
    if (source === 'detail') setDetailOpen(false)
    setEditingId(event.id)
    setEventDate(event.event_date)
    setColor(event.color ?? 'lesson')
    const parts = source === 'detail' ? splitBody(event.body) : { title: event.body, note: '' }
    setBody(parts.title)
    setNote(parts.note)
    setStudentIds(event.students.map((student) => student.student_id))
    setClassIds((event.classes ?? []).map((row) => row.class_id))
    setStudentQuery('')
    setTargetMode('student')
    setFormError('')
    setAddOpen(true)
    await loadStudents()
  }

  const removeEvent = async () => {
    const id = deleteId
    if (id == null || deletingRef.current) return
    deletingRef.current = true
    setDeleting(true)
    setError('')
    try {
      await calendarService.remove(id)
      setEvents((current) => current.filter((row) => row.id !== id))
      setDeleteId(null)
      notifyCalendarEventsChanged()
    } catch {
      setError('일정을 지우지 못했어요.')
    } finally {
      deletingRef.current = false
      setDeleting(false)
    }
  }

  const toggleDone = async (event: CalendarEvent) => {
    const next = !event.done
    setEvents((current) => current.map((row) => (row.id === event.id ? { ...row, done: next } : row)))
    setError('')
    try {
      await calendarService.update(event.id, { done: next })
      notifyCalendarEventsChanged()
    } catch {
      setEvents((current) =>
        current.map((row) => (row.id === event.id ? { ...row, done: event.done } : row)),
      )
      setError('일정을 체크하지 못했어요.')
    }
  }

  const studentQueryTrimmed = studentQuery.trim()
  const visibleStudents = students.filter(
    (student) =>
      studentQueryTrimmed === '' ||
      hangulIncludes(student.name, studentQueryTrimmed) ||
      student.phone.includes(studentQueryTrimmed),
  )

  const showTarget = (mode: 'student' | 'class') => {
    setTargetMode(mode)
    setStudentQuery('')
  }

  const classGroups = useMemo(() => {
    const groups = new Map<number, { id: number; name: string; studentIds: number[] }>()
    for (const student of students) {
      for (const cls of student.classes) {
        const group = groups.get(cls.id) ?? { id: cls.id, name: cls.name, studentIds: [] }
        group.studentIds.push(student.id)
        groups.set(cls.id, group)
      }
    }
    return [...groups.values()].sort((a, b) => compareClassName(a.name, b.name))
  }, [students])

  const visibleClasses = classGroups.filter(
    (group) => studentQueryTrimmed === '' || hangulIncludes(group.name, studentQueryTrimmed),
  )
  const selectedNames = studentIds
    .map((id) => students.find((student) => student.id === id)?.name)
    .filter((name): name is string => Boolean(name))

  const eventsOn = (key: string) =>
    events.filter((event) => event.event_date === key).sort((a, b) => a.id - b.id)

  const cursorKey = dateKey(cursor)
  const cursorEvents = eventsOn(cursorKey)
  const popoverEvent = events.find((event) => event.id === popoverId) ?? null
  const monthPopover = (() => {
    if (!popoverEvent || view !== 'month') return null
    const index = detailMonthCells.findIndex((date) => dateKey(date) === popoverEvent.event_date)
    if (index < 0) return null
    const column = (index % 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6
    const row = Math.floor(index / 7)
    const fromBottom = detailMonthCells.length / 7 - 1 - row
    const place =
      fromBottom <= 1
        ? (`b${fromBottom}` as 'b0' | 'b1')
        : (`r${row}` as 'r0' | 'r1' | 'r2' | 'r3' | 'r4' | 'r5')
    return { column, place }
  })()
  const editingEvent = events.find((event) => event.id === editingId) ?? null

  const toggleStudent = (id: number) => {
    const removing = studentIds.includes(id)
    setStudentIds((current) =>
      current.includes(id) ? current.filter((studentId) => studentId !== id) : [...current, id],
    )
    if (!removing) return
    setClassIds((current) =>
      current.filter((classId) => {
        const group = classGroups.find((row) => row.id === classId)
        return group ? !group.studentIds.includes(id) : false
      }),
    )
  }

  const toggleClass = (classId: number, memberIds: number[]) => {
    const on = classIds.includes(classId)
    const nextClassIds = on ? classIds.filter((id) => id !== classId) : [...classIds, classId]
    const keptByClass = new Set(
      classGroups
        .filter((group) => nextClassIds.includes(group.id))
        .flatMap((group) => group.studentIds),
    )
    setClassIds(nextClassIds)
    setStudentIds((current) => {
      if (!on) return [...new Set([...current, ...memberIds])]
      return current.filter((id) => !memberIds.includes(id) || keptByClass.has(id))
    })
  }

  const schedulePopover = (column: 0 | 1 | 2 | 3 | 4 | 5 | 6, place?: 'r0' | 'r1' | 'r2' | 'r3' | 'r4' | 'r5' | 'b0' | 'b1') => {
    if (!popoverEvent) return null
    return (
      <div
        ref={popoverRef}
        className={styles.popover(place ? { column, place } : { column })}
        role="dialog"
        aria-label={eventTitle(popoverEvent)}
      >
        <div className={styles.popoverTitleRow}>
          <span className={styles.popoverDot({ tone: popoverEvent.color ?? 'lesson' })} />
          <p className={styles.popoverTitle}>{eventTitle(popoverEvent)}</p>
        </div>
        <p className={styles.popoverDate}>
          {parseKey(popoverEvent.event_date).getMonth() + 1}월 {parseKey(popoverEvent.event_date).getDate()}일 (
          {WEEKDAY_LABELS[parseKey(popoverEvent.event_date).getDay()]})
        </p>
        <div className={styles.popoverRule} />
        <div className={styles.popoverRow}>
          <span className={styles.popoverLabel}>대상</span>
          {popoverEvent.classes[0] ? (
            <span className={styles.popoverTag}>{popoverEvent.classes[0].class_name}</span>
          ) : (
            <p className={styles.popoverValue}>{eventAudience(popoverEvent) || '대상 없음'}</p>
          )}
        </div>
        <div className={styles.popoverRow}>
          <span className={styles.popoverLabel}>내용</span>
          <p className={styles.popoverValue}>{eventNote(popoverEvent) || eventTitle(popoverEvent)}</p>
        </div>
        <div className={styles.popoverRule} />
        <div className={styles.popoverFooter}>
          <button type="button" className={styles.textLink} onClick={() => void openEdit(popoverEvent, 'detail')}>
            수정
          </button>
          <button type="button" className={styles.quietButton} onClick={() => setDeleteId(popoverEvent.id)}>
            지우기
          </button>
        </div>
      </div>
    )
  }

  const eventActions = (event: CalendarEvent) => (
    <span className={styles.itemActions}>
      <button type="button" className={styles.editLink} onClick={() => void openEdit(event)}>
        수정
      </button>
      <button type="button" className={styles.deleteButton} onClick={() => setDeleteId(event.id)}>
        지우기
      </button>
    </span>
  )

  return (
    <section className={styles.card} aria-label="캘린더">
      <div className={styles.split}>
      <div className={styles.monthPane}>
      <div className={styles.header}>
        <div className={styles.monthHeading}>
          <Text variant="headingSm" as="h2" className={`${styles.headingReset} ${styles.monthTitle}`}>
            {month.getFullYear()}년 {month.getMonth() + 1}월
          </Text>
          <button type="button" className={styles.calendarIconButton} aria-label="일정 자세히 보기" onClick={openDetail}>
            <CalendarIcon width={16} height={16} />
          </button>
        </div>
        <div className={styles.nav}>
          <button type="button" className={styles.navIcon} aria-label="이전" onClick={() => shiftMonth(-1)}>
            <ChevronLeftIcon width={24} height={24} />
          </button>
          <button
            type="button"
            className={styles.todayButton}
            onClick={() => {
              setMonth(new Date(today.getFullYear(), today.getMonth(), 1))
              setSelectedKey(todayKey)
            }}
          >
            오늘
          </button>
          <button type="button" className={styles.navIcon} aria-label="다음" onClick={() => shiftMonth(1)}>
            <ChevronRightIcon width={24} height={24} />
          </button>
        </div>
      </div>
      <div className={styles.weekdays}>
        {MONTH_WEEKDAYS.map((label) => (
          <span key={label} className={styles.weekday}>
            <Text variant="labelSm" color="gray500">
              {label}
            </Text>
          </span>
        ))}
      </div>
      <div className={styles.grid}>
        {cells.map((date) => {
          const key = dateKey(date)
          if (date.getMonth() !== month.getMonth()) {
            return <span key={key} className={styles.dayBlank} />
          }
          return (
            <button
              key={key}
              type="button"
              className={styles.day({
                outside: false,
                selected: key === selectedKey,
                today: key === todayKey,
                sunday: date.getDay() === 0,
              })}
              onClick={() => setSelectedKey(key)}
              onDoubleClick={() => {
                setSelectedKey(key)
                void openAdd(key)
              }}
            >
              <span>{date.getDate()}</span>
              {dotsByDate.get(key)?.size ? (
                <span className={styles.dayDots}>
                  {CALENDAR_COLORS.filter((item) => dotsByDate.get(key)?.has(item.id)).map((item) => (
                    <span
                      key={item.id}
                      className={styles.dot({ tone: item.id, selected: key === selectedKey })}
                    />
                  ))}
                </span>
              ) : (
                <span className={styles.dotSpacer} />
              )}
            </button>
          )
        })}
      </div>
      </div>
      <div className={styles.eventPane}>
        <div>
          <div className={styles.dayHead}>
            <Text variant="titleSm" as="h3" className={`${styles.headingReset} ${styles.paneTitle}`}>
              {selectedKey === todayKey ? '오늘 일정' : `${shortDate(selectedKey)} 일정`}
            </Text>
            <button type="button" className={styles.addButton} onClick={() => void openAdd(selectedKey)}>
              + 일정 추가
            </button>
          </div>
          <p className={styles.todaySummary}>
            일정 {selectedEvents.length}개 · 완료 {selectedDone}개
          </p>
        </div>
        <div className={styles.todayScroll}>
          {selectedEvents.length > 0 ? (
            <ul className={styles.list}>
              {selectedEvents.map((event) => {
                const audience = eventAudience(event)
                const title = eventTitle(event)
                return (
                  <li key={event.id} className={styles.item}>
                    <button
                      type="button"
                      className={`${styles.checkButton} ${styles.checkLine}`}
                      aria-pressed={event.done}
                      aria-label={event.done ? `${title} 체크 해제` : `${title} 체크`}
                      onClick={() => void toggleDone(event)}
                    >
                      {event.done ? <CheckboxOnIcon width={16} height={16} /> : <span className={styles.checkOff} />}
                    </button>
                    <div className={styles.eventCopy}>
                      <span className={event.done ? styles.eventTitleDone : styles.eventTitleLine}>{title}</span>
                      {audience ? (
                        <span className={event.done ? styles.eventAudienceDone : styles.eventAudience}>{audience}</span>
                      ) : null}
                    </div>
                    {eventActions(event)}
                  </li>
                )
              })}
            </ul>
          ) : null}
          {error ? (
            <Text variant="labelSm" color="error500" as="p" className={styles.note}>
              {error}
            </Text>
          ) : null}
        </div>
      </div>
      </div>
      <div className={styles.upcomingPane}>
        <Text variant="titleSm" as="h3" className={`${styles.headingReset} ${styles.paneTitle}`}>
          다가오는 일정
        </Text>
        {upcomingEvents.length > 0 ? (
          <ul className={styles.upcomingList}>
            {upcomingEvents.map((event) => {
              const title = eventTitle(event)
              return (
                <li key={event.id} className={styles.upcomingItem}>
                  <span className={styles.upcomingLead}>
                    <button
                      type="button"
                      className={styles.checkButton}
                      aria-pressed={event.done}
                      aria-label={event.done ? `${title} 체크 해제` : `${title} 체크`}
                      onClick={() => void toggleDone(event)}
                    >
                      {event.done ? <CheckboxOnIcon width={16} height={16} /> : <span className={styles.checkOff} />}
                    </button>
                    <span className={event.done ? styles.upcomingDateDone : styles.upcomingDate}>
                      {shortDate(event.event_date)}
                    </span>
                  </span>
                  <span className={event.done ? styles.eventBodyDone : styles.eventBody}>{title}</span>
                  {eventActions(event)}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className={styles.upcomingEmpty}>앞으로 일주일 안에는 일정이 없어요.</p>
        )}
      </div>
      <ConfirmModal
        isOpen={deleteId != null}
        onClose={() => {
          if (!deleting) setDeleteId(null)
        }}
        onConfirm={() => void removeEvent()}
        title="이 일정을 지울까요?"
        descriptions={['지운 일정은 캘린더에서 사라져요.']}
        confirmLabel="지우기"
        confirmVariant="danger"
      />
      <Modal isOpen={detailOpen} onClose={() => setDetailOpen(false)} size="schedule">
        <div className={styles.scheduleShell}>
          <div className={styles.scheduleHeader}>
            <Text variant="headingLg" as="h2" className={`${styles.headingReset} ${styles.scheduleTitle}`}>
              일정
            </Text>
            <div className={styles.viewToggle} role="tablist" aria-label="일정 보기">
              {VIEWS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={view === item.id}
                  className={styles.viewOption({ active: view === item.id })}
                  onClick={() => {
                    setPopoverId(null)
                    setView(item.id)
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button type="button" className={styles.scheduleClose} aria-label="닫기" onClick={() => setDetailOpen(false)}>
              <CloseGlyph width={24} height={24} />
            </button>
          </div>
          <div className={styles.scheduleToolbar}>
            <div className={styles.scheduleNav}>
              <button type="button" className={styles.scheduleNavIcon} aria-label="이전" onClick={() => shiftCursor(-1)}>
                <ChevronLeftIcon width={24} height={24} />
              </button>
              <p className={styles.scheduleRange}>{rangeLabel()}</p>
              <button type="button" className={styles.scheduleNavIcon} aria-label="다음" onClick={() => shiftCursor(1)}>
                <ChevronRightIcon width={24} height={24} />
              </button>
              <button
                type="button"
                className={styles.scheduleToday}
                onClick={() => {
                  setPopoverId(null)
                  setCursor(new Date(today.getFullYear(), today.getMonth(), today.getDate()))
                }}
              >
                오늘
              </button>
            </div>
            <button
              type="button"
              className={styles.scheduleAdd}
              aria-label="일정 추가"
              onClick={() => void openAdd(view === 'day' ? cursorKey : selectedKey, 'detail')}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M5.338 12V6.662H0V5.328H5.338V0H6.662V5.328H12V6.662H6.662V12H5.338Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
          {view === 'month' ? (
            <div className={styles.scheduleStage}>
            <div className={styles.monthBoard}>
              <div className={styles.monthWeekdays}>
                {MONTH_WEEKDAYS.map((label) => (
                  <span
                    key={label}
                    className={`${styles.monthWeekday}${label === '일' ? ` ${styles.monthWeekdaySunday}` : ''}`}
                  >
                    {label}
                  </span>
                ))}
              </div>
              {Array.from({ length: detailMonthCells.length / 7 }, (_, weekIndex) => (
                <div key={weekIndex} className={styles.monthWeek}>
                  {detailMonthCells.slice(weekIndex * 7, weekIndex * 7 + 7).map((date) => {
                    const key = dateKey(date)
                    const outside = date.getMonth() !== cursor.getMonth()
                    const dayEvents = eventsOn(key)
                    const shown = dayEvents.slice(0, 2)
                    const hidden = dayEvents.length - shown.length
                    return (
                      <div
                        key={key}
                        className={styles.monthCell({ today: key === todayKey })}
                        onDoubleClick={() => void openAdd(key, 'detail')}
                      >
                        <span
                          className={styles.monthNum({
                            tone: key === todayKey ? 'today' : outside ? 'outside' : date.getDay() === 0 ? 'sunday' : 'default',
                          })}
                        >
                          {date.getDate()}
                        </span>
                        {shown.map((event) => (
                          <button
                            key={event.id}
                            type="button"
                            data-calendar-card=""
                            className={styles.monthChip({ tone: event.color ?? 'lesson', done: event.done })}
                            onClick={() => setPopoverId(event.id)}
                          >
                            {eventTitle(event)}
                          </button>
                        ))}
                        {hidden > 0 ? (
                          <button
                            type="button"
                            className={styles.monthMore}
                            onClick={() => {
                              setCursor(date)
                              setView('day')
                            }}
                          >
                            +{hidden}개 더
                          </button>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
            {monthPopover ? schedulePopover(monthPopover.column, monthPopover.place) : null}
            </div>
          ) : null}
          {view === 'week' ? (
            <div className={styles.scheduleStage}>
              <div className={styles.weekBoard}>
                {weekDays.map((date) => {
                  const key = dateKey(date)
                  const dayEvents = eventsOn(key)
                  return (
                    <div key={key} className={styles.weekColumn({ today: key === todayKey })}>
                      <div className={styles.weekHead}>
                        {key === todayKey ? (
                          <span className={styles.weekTodayNum}>{date.getDate()}</span>
                        ) : (
                          <span className={`${styles.weekDate}${date.getDay() === 0 ? ` ${styles.weekDateSunday}` : ''}`}>
                            {date.getDate()}
                          </span>
                        )}
                        <span className={styles.weekWeekday}>{WEEKDAY_LABELS[date.getDay()]}</span>
                      </div>
                      <div
                        className={styles.weekItems}
                        onDoubleClick={() => void openAdd(key, 'detail')}
                      >
                        {dayEvents.map((event) => {
                          const audience = eventAudience(event)
                          return (
                            <button
                              key={event.id}
                              type="button"
                              data-calendar-card=""
                              className={styles.weekCard({
                                tone: event.color ?? 'lesson',
                                done: event.done,
                                selected: popoverId === event.id,
                              })}
                              onClick={() => setPopoverId(event.id)}
                            >
                              <span className={styles.weekCardTitle}>{eventTitle(event)}</span>
                              {audience ? <span className={styles.weekCardMeta}>{audience}</span> : null}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
              {popoverEvent
                ? schedulePopover(
                    Math.max(
                      0,
                      weekDays.findIndex((date) => dateKey(date) === popoverEvent.event_date),
                    ) as 0 | 1 | 2 | 3 | 4 | 5 | 6,
                  )
                : null}
            </div>
          ) : null}
          {view === 'day' ? (
            <div className={styles.dayBoard}>
              <p className={styles.dayCount}>
                일정 {cursorEvents.length}개 · 완료 {cursorEvents.filter((event) => event.done).length}개
              </p>
              {cursorEvents.map((event) => {
                const audience = eventAudience(event)
                return (
                  <div key={event.id} className={`${styles.dayRow}${event.done ? ` ${styles.dayRowDone}` : ''}`}>
                    <button
                      type="button"
                      className={styles.checkButton}
                      aria-pressed={event.done}
                      aria-label={event.done ? `${event.body} 체크 해제` : `${event.body} 체크`}
                      onClick={() => void toggleDone(event)}
                    >
                      {event.done ? <CheckboxOnIcon width={16} height={16} /> : <span className={styles.checkOff} />}
                    </button>
                    <div className={styles.dayText}>
                      <p className={styles.dayTitle({ done: event.done })}>{eventTitle(event)}</p>
                      {audience ? <p className={styles.dayMeta}>{audience}</p> : null}
                    </div>
                    <div className={styles.dayActions}>
                      <button type="button" className={styles.textLink} onClick={() => void openEdit(event, 'detail')}>
                        수정
                      </button>
                      <button type="button" className={styles.quietButton} onClick={() => setDeleteId(event.id)}>
                        지우기
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : null}
        </div>
      </Modal>
      <Modal isOpen={addOpen} onClose={closeForm} size={formReturn === 'detail' ? 'schedule' : 'panel'}>
        <div className={formReturn === 'detail' ? `${styles.dialog} ${styles.dialogDetail}` : styles.dialog}>
          <div className={styles.dialogTitleRow}>
            {formReturn === 'detail' ? (
              <button type="button" className={styles.scheduleBack} onClick={closeForm}>
                <ArrowLeftIcon width={24} height={24} />
                <Text variant="headingLg" as="span" className={`${styles.headingReset} ${styles.dialogTitle}`}>
                  {editingId != null ? '일정 수정' : '일정 추가'}
                </Text>
              </button>
            ) : (
              <Text variant="headingLg" as="h2" className={`${styles.headingReset} ${styles.dialogTitle}`}>
                {editingId != null ? '일정 수정' : '일정 추가'}
              </Text>
            )}
            {formReturn === 'detail' ? null : (
              <button type="button" className={styles.closeButton} aria-label="닫기" onClick={closeForm}>
                <CloseGlyph width={24} height={24} />
              </button>
            )}
          </div>
          {formReturn === 'detail' && editingEvent ? (
            <p className={styles.scheduleContext}>
              {parseKey(editingEvent.event_date).getMonth() + 1}월 {parseKey(editingEvent.event_date).getDate()}일 (
              {WEEKDAY_LABELS[parseKey(editingEvent.event_date).getDay()]})  {eventTitle(editingEvent)}
            </p>
          ) : null}
          <div className={formReturn === 'detail' ? styles.dialogSplit : styles.formStack}>
          <div className={styles.formColumn}>
          <div className={styles.field}>
            <div className={styles.dateLabelRow}>
              <Text variant="bodyLg">날짜</Text>
              <div className={styles.swatches} role="radiogroup" aria-label="일정 색">
                {CALENDAR_COLORS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={color === item.id}
                    aria-label={item.label}
                    className={styles.swatch({ tone: item.id, selected: color === item.id })}
                    onClick={() => setColor(item.id)}
                  />
                ))}
              </div>
            </div>
            <ScheduleDateField
              value={eventDate}
              buttonClassName={styles.formDateButton}
              valueFormat={formReturn === 'detail' ? 'yyyy-MM-dd' : undefined}
              icon={formReturn === 'detail' ? 'calendar' : 'chevron'}
              onChange={showFormDate}
            />
          </div>
          {formReturn === 'detail' && editingId != null ? (
            <label className={styles.field}>
              <Text variant="bodyLg">일정</Text>
              <Input className={styles.titleInput} maxLength={100} value={body} onChange={(event) => setBody(event.target.value)} />
            </label>
          ) : null}
          <label className={styles.field}>
            <Text variant="bodyLg">내용</Text>
            <Textarea
              maxLength={500}
              className={formReturn === 'detail' ? styles.bodyInputTall : styles.bodyInput}
              placeholder={formReturn === 'detail' ? '' : '예) 고1 보강 수업 10:00'}
              value={formReturn === 'detail' && editingId != null ? note : body}
              onChange={(event) =>
                formReturn === 'detail' && editingId != null ? setNote(event.target.value) : setBody(event.target.value)
              }
            />
          </label>
          </div>
          <div className={styles.targetBlock}>
            <div className={styles.targetSummary}>
              <Text variant="bodyLg">대상</Text>
              <p className={styles.targetNames}>{targetSummary(selectedNames)}</p>
            </div>
            <div className={styles.targetPicker}>
              <div className={`${styles.targetTabs} ${tabBarMotion}`} role="tablist" aria-label="학생 또는 반" ref={targetBarRef}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={targetMode === 'student'}
                  data-tab-active={targetMode === 'student' ? 'true' : 'false'}
                  className={`${styles.targetTab}${targetMode === 'student' ? ` ${styles.targetTabActive}` : ''}`}
                  onClick={() => showTarget('student')}
                >
                  학생
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={targetMode === 'class'}
                  data-tab-active={targetMode === 'class' ? 'true' : 'false'}
                  className={`${styles.targetTab}${targetMode === 'class' ? ` ${styles.targetTabActive}` : ''}`}
                  onClick={() => showTarget('class')}
                >
                  반
                </button>
                <TabIndicator ready={targetReady} />
              </div>
              {studentStatus === 'ready' ? (
                <Input
                  className={styles.searchInput}
                  value={studentQuery}
                  placeholder={targetMode === 'student' ? '학생 이름 또는 전화번호 검색' : '반 이름 검색'}
                  onChange={(event) => setStudentQuery(event.target.value)}
                />
              ) : null}
              <div className={`${styles.students} ${targetMotionClass}`}>
                {studentStatus !== 'ready' ? (
                  <Text variant="bodyMd" color="gray500">
                    {studentStatus === 'error' ? '목록을 불러오지 못했어요.' : '불러오는 중'}
                  </Text>
                ) : viewTarget === 'class' ? (
                  classGroups.length === 0 ? (
                    <Text variant="bodyMd" color="gray500">
                      등록된 반이 없어요.
                    </Text>
                  ) : visibleClasses.length === 0 ? (
                    <Text variant="bodyMd" color="gray500">
                      검색 결과가 없어요
                    </Text>
                  ) : (
                    visibleClasses.map((group) => {
                      const selected = classIds.includes(group.id)
                      return (
                        <button
                          key={group.id}
                          type="button"
                          className={styles.studentButton}
                          aria-pressed={selected}
                          onClick={() => toggleClass(group.id, group.studentIds)}
                        >
                          {selected ? <CheckboxOnIcon width={16} height={16} /> : <span className={styles.checkOff} />}
                          <Text variant="titleSm" className={styles.studentName}>
                            {group.name}
                          </Text>
                          <span className={styles.studentMeta}>
                            <span className={styles.studentClass}>{group.studentIds.length}명</span>
                          </span>
                        </button>
                      )
                    })
                  )
                ) : students.length === 0 ? (
                  <Text variant="bodyMd" color="gray500">
                    등록된 학생이 없어요.
                  </Text>
                ) : visibleStudents.length === 0 ? (
                  <Text variant="bodyMd" color="gray500">
                    검색 결과가 없어요
                  </Text>
                ) : (
                  visibleStudents.map((student) => {
                    const selected = studentIds.includes(student.id)
                    const school = schoolLine(student)
                    const classes = classLine(student)
                    return (
                      <button
                        key={student.id}
                        type="button"
                        className={styles.studentButton}
                        aria-pressed={selected}
                        onClick={() => toggleStudent(student.id)}
                      >
                        {selected ? <CheckboxOnIcon width={16} height={16} /> : <span className={styles.checkOff} />}
                        <Text variant="titleSm" className={styles.studentName}>
                          {student.name}
                        </Text>
                        <span className={styles.studentMeta}>
                          {school ? (
                            <Text variant="bodyMd" color="gray500" className={styles.studentSchool}>
                              {school}
                            </Text>
                          ) : (
                            <span />
                          )}
                          {classes ? <span className={styles.studentClass}>{classes}</span> : null}
                        </span>
                      </button>
                    )
                  })
                )}
              </div>
            </div>
          </div>
          </div>
          {formError ? (
            <Text variant="bodyMd" color="error500">
              {formError}
            </Text>
          ) : null}
          <div className={formReturn === 'detail' ? `${styles.formActions} ${styles.formActionsEnd}` : styles.formActions}>
            <button type="button" className={styles.formButton} onClick={closeForm}>
              취소
            </button>
            <button
              type="button"
              className={`${styles.formButton} ${styles.formSave}`}
              disabled={saving || body.trim() === '' || eventDate === ''}
              onClick={() => void saveEvent()}
            >
              저장
            </button>
          </div>
        </div>
      </Modal>
    </section>
  )
}
