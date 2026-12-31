'use client'

import { useEffect, useMemo, useState } from 'react'
import ScheduleDateField from '@/app/(main)/lesson/[id]/_components/AlimtalkSendModal/ScheduleDateField'
import { MobileActions, MobileButton, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import { compareClassName } from '@/lib/compareClassName'
import { hangulIncludes } from '@/lib/hangulSearch'
import { calendarService } from '@/services/calendar'
import { studentService } from '@/services/student'
import { CALENDAR_COLORS, type CalendarEvent, type CalendarEventColor } from '@/types/calendar'
import { fieldLabel, targetSummary } from './schedule'
import * as styles from './MobileSchedule.css'

type TargetStudent = {
  id: number
  name: string
  phone: string
  school: string
  classes: Array<{ id: number; name: string }>
}

export type ScheduleDraft = { date: string; event: CalendarEvent | null }

function Box({ on }: { on: boolean }) {
  return <span className={styles.box}>{on ? <MobileIcon name="check-20" size={18} /> : null}</span>
}

export default function ScheduleForm({
  draft,
  onClose,
  onSaved,
}: {
  draft: ScheduleDraft
  onClose: () => void
  onSaved: (date: string) => void
}) {
  const { event } = draft
  const [date, setDate] = useState(event?.event_date ?? draft.date)
  const [color, setColor] = useState<CalendarEventColor>(event?.color ?? 'lesson')
  const [body, setBody] = useState(event?.body ?? '')
  const [studentIds, setStudentIds] = useState<number[]>(() => event?.students.map((row) => row.student_id) ?? [])
  const [classIds, setClassIds] = useState<number[]>(() => (event?.classes ?? []).map((row) => row.class_id))
  const [students, setStudents] = useState<TargetStudent[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [mode, setMode] = useState<'student' | 'class'>('student')
  const [query, setQuery] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    studentService
      .getStudents()
      .then((result) => {
        if (cancelled) return
        setStudents(
          result.data.map((student) => ({
            id: student.id,
            name: student.name,
            phone: student.phone ?? '',
            school: [student.school_name ?? '', student.grade ?? ''].map((part) => part.trim()).filter(Boolean).join(', '),
            classes: (student.classes ?? []).map((cls) => ({ id: cls.id, name: cls.name })),
          })),
        )
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const groups = useMemo(() => {
    const map = new Map<number, { id: number; name: string; studentIds: number[] }>()
    for (const student of students) {
      for (const cls of student.classes) {
        const group = map.get(cls.id) ?? { id: cls.id, name: cls.name, studentIds: [] }
        group.studentIds.push(student.id)
        map.set(cls.id, group)
      }
    }
    return [...map.values()].sort((a, b) => compareClassName(a.name, b.name))
  }, [students])

  const keyword = query.trim()
  const visibleStudents = students.filter(
    (student) => keyword === '' || hangulIncludes(student.name, keyword) || student.phone.includes(keyword),
  )
  const visibleGroups = groups.filter((group) => keyword === '' || hangulIncludes(group.name, keyword))
  const selectedNames = studentIds
    .map(
      (id) =>
        students.find((student) => student.id === id)?.name ??
        event?.students.find((row) => row.student_id === id)?.student_name,
    )
    .filter((name): name is string => Boolean(name))

  const toggleStudent = (id: number) => {
    if (!studentIds.includes(id)) {
      setStudentIds([...studentIds, id])
      return
    }
    setStudentIds(studentIds.filter((studentId) => studentId !== id))
    setClassIds(classIds.filter((classId) => {
      const group = groups.find((row) => row.id === classId)
      return group ? !group.studentIds.includes(id) : false
    }))
  }

  const toggleClass = (classId: number, memberIds: number[]) => {
    if (!classIds.includes(classId)) {
      setClassIds([...classIds, classId])
      setStudentIds([...new Set([...studentIds, ...memberIds])])
      return
    }
    const next = classIds.filter((id) => id !== classId)
    const kept = new Set(groups.filter((group) => next.includes(group.id)).flatMap((group) => group.studentIds))
    setClassIds(next)
    setStudentIds(studentIds.filter((id) => !memberIds.includes(id) || kept.has(id)))
  }

  const canSave = !saving && body.trim() !== ''

  const save = async () => {
    if (!canSave) return
    setSaving(true)
    setError('')
    const input = { event_date: date, body: body.trim(), student_ids: studentIds, class_ids: classIds, color }
    try {
      if (event) await calendarService.update(event.id, input)
      else await calendarService.create(input)
      onSaved(date)
    } catch {
      setError(event ? '일정을 수정하지 못했어요.' : '일정을 추가하지 못했어요.')
      setSaving(false)
    }
  }

  const title = event ? '일정 수정' : '일정 추가'
  const searchLabel = mode === 'student' ? '학생 이름 또는 전화번호 검색' : '반 이름 검색'

  return (
    <MobileSheet
      open
      onClose={onClose}
      label={title}
      title={title}
      footer={
        <>
          {error ? <p className={styles.error} role="alert">{error}</p> : null}
          <MobileActions>
            <MobileButton tone="gray" onClick={onClose}>취소</MobileButton>
            <MobileButton disabled={!canSave} onClick={() => void save()}>저장</MobileButton>
          </MobileActions>
        </>
      }
    >
      <div className={styles.fieldRow}>
        <div className={styles.fieldHalf}>
          <span className={styles.label}>날짜</span>
          <ScheduleDateField
            value={date}
            onChange={setDate}
            buttonClassName={styles.dateButton}
            valueLabel={fieldLabel(date)}
            icon="none"
          />
        </div>
        <div className={styles.fieldHalf}>
          <span className={styles.label}>색</span>
          <div className={styles.swatches} role="radiogroup" aria-label="일정 색">
            {CALENDAR_COLORS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={color === item.id}
                aria-label={item.label}
                className={`${styles.swatch} ${styles.toneVar[item.id]}`}
                onClick={() => setColor(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
      <label className={styles.field}>
        <span className={styles.label}>내용</span>
        <textarea
          className={styles.textarea}
          maxLength={500}
          placeholder="예) 3반 보강 수업 10:00"
          value={body}
          onChange={(change) => setBody(change.target.value)}
        />
      </label>
      <div className={styles.field}>
        <div className={styles.targetHead}>
          <span className={styles.label}>대상</span>
          <span className={styles.targetSummary}>{targetSummary(selectedNames)}</span>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="학생 또는 반">
          {(['student', 'class'] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={styles.tab}
              onClick={() => {
                setMode(id)
                setQuery('')
              }}
            >
              {id === 'student' ? '학생' : '반'}
            </button>
          ))}
        </div>
        {status === 'ready' ? (
          <label className={styles.search}>
            <MobileIcon name="search" size={16} />
            <input
              className={styles.searchInput}
              value={query}
              placeholder={searchLabel}
              aria-label={searchLabel}
              onChange={(change) => setQuery(change.target.value)}
            />
          </label>
        ) : null}
        <div className={styles.targets}>
          {status !== 'ready' ? (
            <p className={styles.targetEmpty}>{status === 'error' ? '목록을 불러오지 못했어요.' : '불러오는 중'}</p>
          ) : mode === 'class' ? (
            visibleGroups.length === 0 ? (
              <p className={styles.targetEmpty}>{groups.length === 0 ? '등록된 반이 없어요.' : '검색 결과가 없어요'}</p>
            ) : (
              visibleGroups.map((group) => {
                const on = classIds.includes(group.id)
                return (
                  <button
                    key={group.id}
                    type="button"
                    className={styles.target}
                    aria-pressed={on}
                    onClick={() => toggleClass(group.id, group.studentIds)}
                  >
                    <Box on={on} />
                    <span className={styles.targetClassName}>{group.name}</span>
                    <span className={styles.targetSide}>{group.studentIds.length}명</span>
                  </button>
                )
              })
            )
          ) : visibleStudents.length === 0 ? (
            <p className={styles.targetEmpty}>{students.length === 0 ? '등록된 학생이 없어요.' : '검색 결과가 없어요'}</p>
          ) : (
            visibleStudents.map((student) => {
              const on = studentIds.includes(student.id)
              const classes = student.classes.map((cls) => cls.name).filter(Boolean).join(', ')
              return (
                <button
                  key={student.id}
                  type="button"
                  className={styles.target}
                  aria-pressed={on}
                  onClick={() => toggleStudent(student.id)}
                >
                  <Box on={on} />
                  <span className={styles.targetName}>{student.name}</span>
                  <span className={styles.targetMeta}>{student.school}</span>
                  {classes ? <span className={styles.targetSide}>{classes}</span> : null}
                </button>
              )
            })
          )}
        </div>
      </div>
    </MobileSheet>
  )
}
