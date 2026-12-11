'use client'

import { useEffect, useState } from 'react'
import ChevronDownIcon from '@/assets/icons/icon-chevron-down.svg'
import Text from '@/components/common/Text'
import { notifyCalendarEventsChanged, sortCalendarEvents } from '@/lib/calendarEvents'
import { calendarService } from '@/services/calendar'
import type { CalendarEvent } from '@/types/calendar'
import * as styles from './LessonDayEvents.css'

interface LessonDayEventsProps {
  date: string
}

function eventTarget(event: CalendarEvent): string {
  const audience = event.audience.trim()
  if (audience) return audience
  const classNames = event.classes.map((row) => row.class_name.trim()).filter(Boolean)
  if (classNames.length > 0) return classNames.join(' · ')
  return event.students
    .map((row) => row.student_name.trim())
    .filter(Boolean)
    .join(' · ')
}

function TaskCheckbox({ checked }: { checked: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`${styles.check} ${checked ? styles.checkOn : styles.checkOff}`}
    >
      {checked ? (
        <>
          <rect width="16" height="16" rx="4" fill="currentColor" />
          <path
            d="M4 8.2L7 11L12 5.4"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <rect
          x="0.75"
          y="0.75"
          width="14.5"
          height="14.5"
          rx="3.25"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      )}
    </svg>
  )
}

export default function LessonDayEvents({ date }: LessonDayEventsProps) {
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [error, setError] = useState('')
  const [open, setOpen] = useState(true)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        const rows = await calendarService.list(date, date)
        if (!cancelled) {
          setEvents(rows)
          setError('')
        }
      } catch {
        if (!cancelled) setEvents([])
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [date])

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

  if (events.length === 0 && !error) return null

  const ordered = sortCalendarEvents(events)
  const openCount = events.filter((event) => !event.done).length
  const doneCount = events.length - openCount

  return (
    <section className={styles.wrap} aria-label="캘린더 할 일">
      <div className={styles.header}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          <span className={styles.heading}>캘린더 할 일</span>
          <ChevronDownIcon
            width={16}
            height={16}
            className={`${styles.chevron}${open ? ` ${styles.chevronOpen}` : ''}`}
          />
        </button>
        <span className={styles.count}>{openCount}개</span>
        <span className={styles.doneMeta}>· 완료 {doneCount}</span>
      </div>
      {open && ordered.length > 0 ? (
        <ul className={styles.list}>
          {ordered.map((event) => {
            const target = eventTarget(event)
            return (
              <li key={event.id} className={styles.item}>
                <button
                  type="button"
                  className={event.done ? styles.cardDone : styles.card}
                  aria-pressed={event.done}
                  aria-label={event.done ? `${event.body} 완료 해제` : `${event.body} 완료`}
                  onClick={() => void toggleDone(event)}
                >
                  <span className={styles.top}>
                    <TaskCheckbox checked={event.done} />
                    <span className={`${styles.title}${event.done ? ` ${styles.titleDone}` : ''}`}>
                      {event.body}
                    </span>
                  </span>
                  {target ? <span className={styles.tag}>{target}</span> : null}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
      {error ? (
        <Text variant="labelSm" color="error500" as="p" className={styles.error}>
          {error}
        </Text>
      ) : null}
    </section>
  )
}
