'use client'

import { useEffect, useRef, useState } from 'react'
import ChevronDownIcon from '@/assets/icons/icon-chevron-down.svg'
import Text from '@/components/common/Text'
import { notifyCalendarEventsChanged, sortCalendarEvents } from '@/lib/calendarEvents'
import { calendarService } from '@/services/calendar'
import type { CalendarEvent } from '@/types/calendar'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { MobileCheck } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import * as m from '../MobileLesson/MobileLessonList.css'
import * as styles from './LessonDayEvents.css'

interface LessonDayEventsProps {
  date: string
  mobile?: boolean
}

function eventTitle(body: string): string {
  return (body.split('\n')[0] ?? '').trim()
}

function eventTag(event: CalendarEvent): string {
  const classes = event.classes.map((row) => row.class_name.trim()).filter(Boolean)
  const students = event.students.map((row) => row.student_name.trim()).filter(Boolean)
  const names = [...classes, ...students]
  if (names.length > 0) return names.join(' · ')
  return event.audience.trim()
}

function overflowing(el: HTMLElement | null): boolean {
  return el != null && el.scrollWidth > el.clientWidth + 1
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

function EventCard({
  event,
  onToggle,
}: {
  event: CalendarEvent
  onToggle: (event: CalendarEvent) => void
}) {
  const titleRef = useRef<HTMLSpanElement>(null)
  const tagRef = useRef<HTMLSpanElement>(null)
  const [tip, setTip] = useState<string | null>(null)
  const title = eventTitle(event.body)
  const tag = eventTag(event)

  const showTip = (el: HTMLElement | null, text: string) => {
    setTip(overflowing(el) ? text : null)
  }

  return (
    <li className={styles.item}>
      <button
        type="button"
        className={event.done ? styles.cardDone : styles.card}
        aria-pressed={event.done}
        aria-label={event.done ? `${title} 완료 해제` : `${title} 완료`}
        onClick={() => onToggle(event)}
        onMouseEnter={() => {
          if (overflowing(titleRef.current)) setTip(title)
          else if (tag && overflowing(tagRef.current)) setTip(tag)
          else setTip(null)
        }}
        onMouseLeave={() => setTip(null)}
        onFocus={() => showTip(titleRef.current, title)}
        onBlur={() => setTip(null)}
      >
        <span className={styles.top}>
          <TaskCheckbox checked={event.done} />
          <span className={styles.copy}>
            <span ref={titleRef} className={`${styles.title}${event.done ? ` ${styles.titleDone}` : ''}`}>
              {title}
            </span>
            {tag ? (
              <span ref={tagRef} className={event.done ? styles.tagDone : styles.tag}>
                {tag}
              </span>
            ) : null}
            {tip ? (
              <span className={styles.tooltip} role="tooltip">
                <span className={styles.tooltipText}>{tip}</span>
              </span>
            ) : null}
          </span>
        </span>
      </button>
    </li>
  )
}

export default function LessonDayEvents({ date, mobile = false }: LessonDayEventsProps) {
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
  const doneCount = events.filter((event) => event.done).length

  if (mobile) {
    return (
      <section className={m.events} aria-label="캘린더 할 일">
        <div className={m.eventsHead}>
          <h2 className={m.heading}>캘린더 할 일</h2>
          <span className={m.eventsCount}>
            {doneCount} / {events.length} 완료
          </span>
          <button type="button" className={m.toggle} aria-expanded={open} onClick={() => setOpen((current) => !current)}>
            {open ? '접기' : '펼치기'}
            <MobileIcon name="chevron-down-muted" size={16} className={open ? m.flip : undefined} />
          </button>
        </div>
        {open && ordered.length > 0 ? (
          <ul className={m.eventList}>
            {ordered.map((event) => {
              const title = eventTitle(event.body)
              const note = event.body.split('\n').slice(1).join('\n').trim()
              const tag = eventTag(event)
              return (
                <li key={event.id} className={m.eventItem}>
                  <button
                    type="button"
                    className={m.eventRow}
                    aria-pressed={event.done}
                    aria-label={event.done ? `${title} 완료 해제` : `${title} 완료`}
                    onClick={() => void toggleDone(event)}
                  >
                    <MobileCheck on={event.done} size={16} />
                    <span className={m.eventCopy}>
                      <span className={m.eventLine}>
                        <span className={m.eventTitle}>{title}</span>
                        {tag ? <span className={m.eventTag}>{tag}</span> : null}
                      </span>
                      {note ? <span className={m.eventNote}>{note}</span> : null}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : null}
        {error ? <p className={kit.error}>{error}</p> : null}
      </section>
    )
  }

  return (
    <section className={styles.wrap} aria-label="캘린더 할 일">
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.heading}>캘린더 할 일</span>
          <span className={styles.count}>
            {doneCount} / {events.length} 완료
          </span>
        </div>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? '접기' : '펼치기'}
          <ChevronDownIcon
            width={16}
            height={16}
            className={`${styles.chevron}${open ? ` ${styles.chevronOpen}` : ''}`}
          />
        </button>
      </div>
      {open && ordered.length > 0 ? (
        <ul className={styles.list}>
          {ordered.map((event) => (
            <EventCard key={event.id} event={event} onToggle={(row) => void toggleDone(row)} />
          ))}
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
