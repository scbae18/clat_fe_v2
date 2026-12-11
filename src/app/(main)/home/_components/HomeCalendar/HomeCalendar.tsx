'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import CheckIcon from '@/assets/icons/icon-check.svg'
import ChevronLeftIcon from '@/assets/icons/icon-chevron-left.svg'
import ChevronRightIcon from '@/assets/icons/icon-chevron-right.svg'
import CalendarGlyph from './icon-calendar.svg'
import CheckboxOnIcon from './checkbox-on.svg'
import ChevronGlyph from './icon-chevron.svg'
import CloseGlyph from './icon-close.svg'
import Button from '@/components/common/Button'
import ConfirmModal from '@/components/common/ConfirmModal'
import Input from '@/components/common/Input'
import Modal from '@/components/common/Modal'
import Text from '@/components/common/Text'
import Textarea from '@/components/common/Textarea'
import { notifyCalendarEventsChanged, sortCalendarEvents } from '@/lib/calendarEvents'
import { hangulIncludes } from '@/lib/hangulSearch'
import { calendarService } from '@/services/calendar'
import { studentService } from '@/services/student'
import type { CalendarEvent } from '@/types/calendar'
import * as styles from './HomeCalendar.css'

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일']
const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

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

function eventChips(event: CalendarEvent): string[] {
  const names = [
    ...event.classes.map((row) => row.class_name),
    ...event.students.map((row) => row.student_name),
  ].filter(Boolean)
  if (names.length > 0) return names
  if (event.audience) return [event.audience]
  return ['일정']
}

function monthCells(anchor: Date): Date[] {
  const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1)
  const startOffset = (first.getDay() + 6) % 7
  const start = new Date(anchor.getFullYear(), anchor.getMonth(), 1 - startOffset)
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return date
  })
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
  const [eventDate, setEventDate] = useState(todayKey)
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
  const [studentStatus, setStudentStatus] = useState<'idle' | 'ready' | 'error'>('idle')
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleting, setDeleting] = useState(false)
  const deletingRef = useRef(false)

  const cells = useMemo(() => monthCells(month), [month])
  const rangeFrom = dateKey(cells[0])
  const rangeTo = dateKey(cells[cells.length - 1])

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

  const marked = useMemo(() => {
    const dates = new Set<string>()
    for (const event of events) dates.add(event.event_date)
    return dates
  }, [events])

  const selectedEvents = sortCalendarEvents(events.filter((event) => event.event_date === selectedKey))
  const dayEvents = sortCalendarEvents(events.filter((event) => event.event_date === eventDate))
  const openDayEvents = dayEvents.filter((event) => !event.done)
  const doneDayEvents = dayEvents.filter((event) => event.done)
  const selectedDate = parseKey(selectedKey)
  const formDate = /^\d{4}-\d{2}-\d{2}$/.test(eventDate) ? parseKey(eventDate) : selectedDate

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

  const shiftFormDay = (delta: number) => {
    const next = parseKey(/^\d{4}-\d{2}-\d{2}$/.test(eventDate) ? eventDate : selectedKey)
    next.setDate(next.getDate() + delta)
    showFormDate(dateKey(next))
  }

  const reload = async () => {
    const rows = await calendarService.list(rangeFrom, rangeTo)
    setEvents(rows)
  }

  const closeForm = () => {
    setAddOpen(false)
    setEditingId(null)
  }

  const saveEvent = async () => {
    const text = body.trim()
    if (!text || saving) return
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
        })
      } else {
        await calendarService.create({
          event_date: eventDate,
          body: text,
          student_ids: studentIds,
          class_ids: classIds,
        })
      }
      const nextDate = eventDate
      setBody('')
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

  const openAdd = async () => {
    setEditingId(null)
    setEventDate(selectedKey)
    setBody('')
    setStudentIds([])
    setClassIds([])
    setStudentQuery('')
    setTargetMode('student')
    setFormError('')
    setAddOpen(true)
    await loadStudents()
  }

  const openEdit = async (event: CalendarEvent) => {
    setEditingId(event.id)
    setEventDate(event.event_date)
    setBody(event.body)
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
    return [...groups.values()].sort((a, b) => a.name.localeCompare(b.name, 'ko'))
  }, [students])

  const visibleClasses = classGroups.filter(
    (group) => studentQueryTrimmed === '' || hangulIncludes(group.name, studentQueryTrimmed),
  )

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

  return (
    <section className={styles.card} aria-label="캘린더">
      <div className={styles.monthPane}>
      <div className={styles.header}>
        <Text variant="headingSm" as="h2" className={styles.headingReset}>
          {month.getFullYear()}년 {month.getMonth() + 1}월
        </Text>
        <div className={styles.nav}>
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
          <button type="button" className={styles.navIcon} aria-label="이전" onClick={() => shiftMonth(-1)}>
            <ChevronLeftIcon width={24} height={24} />
          </button>
          <button type="button" className={styles.navIcon} aria-label="다음" onClick={() => shiftMonth(1)}>
            <ChevronRightIcon width={24} height={24} />
          </button>
        </div>
      </div>
      <div className={styles.weekdays}>
        {WEEKDAYS.map((label) => (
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
          return (
            <button
              key={key}
              type="button"
              className={styles.day({
                outside: date.getMonth() !== month.getMonth(),
                selected: key === selectedKey,
                today: key === todayKey,
                sunday: date.getDay() === 0,
              })}
              onClick={() => setSelectedKey(key)}
            >
              <span>{date.getDate()}</span>
              {marked.has(key) ? (
                <span className={key === selectedKey ? styles.dotOn : styles.dot} />
              ) : (
                <span className={styles.dotSpacer} />
              )}
            </button>
          )
        })}
      </div>
      </div>
      <div className={styles.eventPane}>
      <div className={styles.dayHead}>
        <Text variant="titleSm" as="h3" className={styles.headingReset}>
          {selectedDate.getMonth() + 1}월 {selectedDate.getDate()}일
        </Text>
        <button type="button" className={styles.addButton} onClick={() => void openAdd()}>
          + 일정 추가
        </button>
      </div>
      {selectedEvents.length === 0 ? (
        <Text variant="bodyMd" color="gray500" as="p" className={styles.note}>
          이 날 적은 일정이 없어요.
        </Text>
      ) : null}
      {selectedEvents.length > 0 ? (
        <ul className={styles.list}>
          {selectedEvents.map((event) => (
            <li key={event.id} className={styles.item}>
              <button
                type="button"
                className={styles.checkButton}
                aria-pressed={event.done}
                aria-label={event.done ? `${event.body} 체크 해제` : `${event.body} 체크`}
                onClick={() => void toggleDone(event)}
              >
                <CheckIcon width={16} height={16} className={event.done ? styles.checkOn : styles.checkIconOff} />
              </button>
              <button type="button" className={styles.itemBodyButton} onClick={() => void toggleDone(event)}>
                <Text
                  variant="bodyMd"
                  color={event.done ? 'gray500' : 'gray900'}
                  className={event.done ? styles.struck : undefined}
                >
                  {event.body}
                </Text>
                {event.audience ? (
                  <Text
                    variant="labelSm"
                    color={event.done ? 'gray500' : 'gray600'}
                    className={event.done ? styles.struck : undefined}
                  >
                    {event.audience}
                  </Text>
                ) : null}
              </button>
              <span className={styles.itemActions}>
                <button type="button" className={styles.editButton} onClick={() => void openEdit(event)}>
                  수정
                </button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setDeleteId(event.id)}>
                  지우기
                </Button>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {error ? (
        <Text variant="labelSm" color="error500" as="p" className={styles.note}>
          {error}
        </Text>
      ) : null}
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
      <Modal
        isOpen={addOpen}
        onClose={closeForm}
        size="day"
        footer={
          <div className={styles.dialogFooter}>
            <button type="button" className={`${styles.textAction} ${styles.cancelAction}`} onClick={closeForm}>
              취소
            </button>
            <button
              type="button"
              className={`${styles.textAction} ${styles.saveAction}`}
              disabled={saving || body.trim() === '' || eventDate === ''}
              onClick={() => void saveEvent()}
            >
              저장하기
            </button>
          </div>
        }
      >
        <div className={styles.dialog}>
          <div className={styles.dialogHeader}>
            <div className={styles.dialogTitleRow}>
              <Text variant="headingLg" as="h2" className={`${styles.headingReset} ${styles.dialogTitle}`}>
                {editingId != null ? '일정 수정' : '일정 추가'}
              </Text>
              <button type="button" className={styles.closeButton} aria-label="닫기" onClick={closeForm}>
                <CloseGlyph width={24} height={24} />
              </button>
            </div>
            <div className={styles.dateNav}>
              <button type="button" className={styles.navChevron} aria-label="이전 날" onClick={() => shiftFormDay(-1)}>
                <ChevronGlyph width={18} height={18} className={styles.navChevronBack} />
              </button>
              <p className={styles.dateLabel}>
                {formDate.getMonth() + 1}월 {formDate.getDate()}일 ({WEEKDAY_LABELS[formDate.getDay()]})
              </p>
              <button type="button" className={styles.navChevron} aria-label="다음 날" onClick={() => shiftFormDay(1)}>
                <ChevronGlyph width={18} height={18} />
              </button>
              <button type="button" className={styles.todayChip} onClick={() => showFormDate(todayKey)}>
                오늘
              </button>
            </div>
          </div>
          <div className={styles.taskBlock}>
            <p className={styles.taskGroupTitle}>
              남은 일 <span className={styles.taskCount}>{openDayEvents.length}</span>
            </p>
            {openDayEvents.map((event, index) => (
              <button
                key={event.id}
                type="button"
                className={`${styles.taskItem}${index === openDayEvents.length - 1 ? ` ${styles.taskItemLast}` : ''}`}
                onClick={() => void toggleDone(event)}
              >
                <span className={styles.checkOff} />
                <span className={styles.taskText}>
                  <span className={styles.taskChips}>
                    {eventChips(event).map((label, chipIndex) => (
                      <span key={`${label}-${chipIndex}`} className={styles.taskChip}>
                        {label}
                      </span>
                    ))}
                  </span>
                  <span className={styles.taskBody}>{event.body}</span>
                </span>
              </button>
            ))}
            <p className={styles.taskGroupTitle}>
              완료 <span className={styles.taskCount}>{doneDayEvents.length}</span>
            </p>
            {doneDayEvents.map((event, index) => (
              <button
                key={event.id}
                type="button"
                className={`${styles.taskItem}${index === doneDayEvents.length - 1 ? ` ${styles.taskItemLast}` : ''}`}
                onClick={() => void toggleDone(event)}
              >
                <CheckboxOnIcon width={16} height={16} />
                <span className={styles.taskText}>
                  <span className={styles.taskChips}>
                    {eventChips(event).map((label, chipIndex) => (
                      <span key={`${label}-${chipIndex}`} className={styles.taskChip} data-done="true">
                        {label}
                      </span>
                    ))}
                  </span>
                  <span className={styles.taskBody} data-done="true">
                    {event.body}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div className={styles.composer}>
            <div className={styles.composerPanel}>
              <div className={styles.form}>
                <label className={styles.field}>
                  <Text variant="bodyLg">날짜</Text>
                  <div className={styles.dateField}>
                    <span className={styles.dateText}>{eventDate}</span>
                    <Input
                      type="date"
                      className={styles.dateInput}
                      value={eventDate}
                      onChange={(event) => showFormDate(event.target.value)}
                    />
                    <CalendarGlyph width={16} height={16} className={styles.dateIcon} aria-hidden />
                  </div>
                </label>
                <div className={styles.targetTabs} role="tablist" aria-label="학생 또는 반">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={targetMode === 'student'}
                    className={`${styles.targetTab}${targetMode === 'student' ? ` ${styles.targetTabActive}` : ''}`}
                    onClick={() => showTarget('student')}
                  >
                    학생
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={targetMode === 'class'}
                    className={`${styles.targetTab}${targetMode === 'class' ? ` ${styles.targetTabActive}` : ''}`}
                    onClick={() => showTarget('class')}
                  >
                    반
                  </button>
                </div>
                {studentStatus === 'ready' ? (
                  <Input
                    className={styles.searchInput}
                    value={studentQuery}
                    placeholder={targetMode === 'student' ? '학생 이름 또는 전화번호 검색' : '반 이름 검색'}
                    onChange={(event) => setStudentQuery(event.target.value)}
                  />
                ) : null}
                <div className={styles.students}>
                  {studentStatus !== 'ready' ? (
                    <Text variant="bodyMd" color="gray500">
                      {studentStatus === 'error' ? '목록을 불러오지 못했어요.' : '불러오는 중'}
                    </Text>
                  ) : targetMode === 'class' ? (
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
                            <Text variant="bodyMd" color="gray500">
                              {group.studentIds.length}명
                            </Text>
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
                          {school || classes ? (
                            <span className={styles.studentMeta}>
                              <Text variant="bodyMd" color="gray500" className={styles.studentSchool}>
                                {school}
                              </Text>
                              {classes ? <span className={styles.studentClass}>{classes}</span> : null}
                            </span>
                          ) : null}
                        </button>
                      )
                    })
                  )}
                </div>
              </div>
              <label className={styles.field}>
                <Text variant="bodyLg">내용</Text>
                <Textarea
                  maxLength={500}
                  className={styles.bodyInput}
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                />
              </label>
            </div>
            {formError ? (
              <Text variant="bodyMd" color="error500">
                {formError}
              </Text>
            ) : null}
          </div>
        </div>
      </Modal>
    </section>
  )
}
