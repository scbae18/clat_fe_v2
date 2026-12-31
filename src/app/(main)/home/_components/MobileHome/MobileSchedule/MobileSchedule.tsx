'use client'

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { useRegisterModal } from '@/components/common/Modal/useRegisterModal'
import { MobileActions, MobileButton, MobileDialog, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import { notifyCalendarEventsChanged } from '@/lib/calendarEvents'
import { calendarService } from '@/services/calendar'
import type { CalendarEvent } from '@/types/calendar'
import * as home from '../MobileHome.css'
import EventList, { type EventHandlers } from './EventList'
import ScheduleForm, { type ScheduleDraft } from './ScheduleForm'
import {
  VIEWS,
  WEEKDAYS,
  addDays,
  dateKey,
  dayLabel,
  eventAudienceFull,
  eventNote,
  eventTitle,
  monthCells,
  monthLabel,
  parseKey,
  rangeAround,
  summaryOf,
  tonesOf,
  weekOf,
  type ScheduleView,
} from './schedule'
import * as styles from './MobileSchedule.css'

const SCREEN_PARAM = 'schedule'
const SCREEN_EVENT = 'clat-mobile-schedule'

function subscribeScreen(onChange: () => void) {
  window.addEventListener('popstate', onChange)
  window.addEventListener(SCREEN_EVENT, onChange)
  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener(SCREEN_EVENT, onChange)
  }
}

const readScreen = () => new URLSearchParams(window.location.search).has(SCREEN_PARAM)

/** 휴대폰 뒤로 가기로 닫히도록 주소에 기록을 남긴다. */
function useScheduleScreen() {
  const open = useSyncExternalStore(subscribeScreen, readScreen, () => false)
  const pushed = useRef(false)

  const show = () => {
    pushed.current = true
    window.history.pushState(null, '', `${window.location.pathname}?${SCREEN_PARAM}=1`)
    window.dispatchEvent(new Event(SCREEN_EVENT))
  }

  const hide = useCallback(() => {
    if (pushed.current) {
      pushed.current = false
      window.history.back()
      return
    }
    window.history.replaceState(null, '', window.location.pathname)
    window.dispatchEvent(new Event(SCREEN_EVENT))
  }, [])

  useEffect(() => {
    if (!open) pushed.current = false
  }, [open])

  return { open, show, hide }
}

function Dots({ events, small }: { events: CalendarEvent[]; small?: boolean }) {
  const tones = tonesOf(events).slice(0, 3)
  if (small && tones.length === 0) return null
  return (
    <span className={small ? styles.cellDots : styles.stripDots} aria-hidden>
      {tones.map((tone) => (
        <span key={tone} className={`${small ? styles.cellDot : styles.stripDot} ${styles.toneVar[tone]}`} />
      ))}
    </span>
  )
}

export default function MobileSchedule({
  onTodayOpenCount,
  onLoadError,
}: {
  onTodayOpenCount: (count: number) => void
  onLoadError: (failed: boolean) => void
}) {
  const [today] = useState(() => new Date())
  const todayKey = dateKey(today)
  const [selectedKey, setSelectedKey] = useState(todayKey)
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [loadedRange, setLoadedRange] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [error, setError] = useState('')
  const [view, setView] = useState<ScheduleView>('month')
  const [draft, setDraft] = useState<ScheduleDraft | null>(null)
  const [detailId, setDetailId] = useState<number | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [deleting, setDeleting] = useState(false)
  const screen = useScheduleScreen()
  const screenRef = useRef<HTMLDivElement>(null)
  const swipeX = useRef<number | null>(null)
  useRegisterModal(screen.open)

  const selected = useMemo(() => parseKey(selectedKey), [selectedKey])
  const { from, to } = rangeAround(selected)
  const range = `${from}:${to}`
  const loading = loadedRange !== range && !error

  useEffect(() => {
    let cancelled = false
    calendarService
      .list(from, to)
      .then((rows) => {
        if (cancelled) return
        setEvents(rows)
        setLoadedRange(`${from}:${to}`)
        setError('')
        onLoadError(false)
      })
      .catch(() => {
        if (cancelled) return
        setError('일정을 불러오지 못했어요.')
        onLoadError(true)
      })
    return () => {
      cancelled = true
    }
  }, [from, to, reloadKey, onLoadError])

  useEffect(() => {
    if (loadedRange !== range || todayKey < from || todayKey > to) return
    onTodayOpenCount(events.filter((event) => event.event_date === todayKey && !event.done).length)
  }, [events, loadedRange, range, from, to, todayKey, onTodayOpenCount])

  const { open: screenOpen, hide: hideScreen } = screen
  const layerOpen = draft != null || detailId != null || deleteId != null

  useEffect(() => {
    if (screenOpen) screenRef.current?.focus({ preventScroll: true })
  }, [screenOpen])

  useEffect(() => {
    if (!screenOpen || layerOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') hideScreen()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [screenOpen, layerOpen, hideScreen])

  const byDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>()
    for (const event of [...events].sort((a, b) => a.id - b.id)) {
      map.set(event.event_date, [...(map.get(event.event_date) ?? []), event])
    }
    return map
  }, [events])
  const eventsOn = (key: string) => byDate.get(key) ?? []

  const setDone = (id: number, done: boolean) =>
    setEvents((current) => current.map((row) => (row.id === id ? { ...row, done } : row)))

  const handlers: EventHandlers = {
    onToggle: (event) => {
      setDone(event.id, !event.done)
      setError('')
      calendarService
        .update(event.id, { done: !event.done })
        .then(notifyCalendarEventsChanged)
        .catch(() => {
          setDone(event.id, event.done)
          setError('일정을 체크하지 못했어요.')
        })
    },
    onOpen: (event) => setDetailId(event.id),
    onEdit: (event) => {
      setDetailId(null)
      setDraft({ date: event.event_date, event })
    },
    onDelete: (event) => setDeleteId(event.id),
  }

  const remove = async () => {
    if (deleteId == null || deleting) return
    setDeleting(true)
    setError('')
    try {
      await calendarService.remove(deleteId)
      setEvents((current) => current.filter((row) => row.id !== deleteId))
      setDetailId(null)
      notifyCalendarEventsChanged()
    } catch {
      setDetailId(null)
      setError('일정을 지우지 못했어요.')
    } finally {
      setDeleteId(null)
      setDeleting(false)
    }
  }

  const add = () => setDraft({ date: selectedKey, event: null })
  const select = (date: Date) => {
    setError('')
    setSelectedKey(dateKey(date))
  }

  const shift = (delta: number) => {
    if (view === 'day') return select(addDays(selected, delta))
    if (view === 'week') return select(addDays(selected, delta * 7))
    const next = new Date(selected.getFullYear(), selected.getMonth() + delta, 1)
    select(dateKey(next).slice(0, 7) === todayKey.slice(0, 7) ? today : next)
  }

  const dayEvents = eventsOn(selectedKey)
  const weekDays = weekOf(selected, 0)
  const weekEvents = weekDays.flatMap((date) => eventsOn(dateKey(date)))
  const detail = events.find((event) => event.id === detailId) ?? null

  const agenda = (showNote = false) => (
    <>
      {error ? <p className={styles.error} role="alert">{error}</p> : null}
      {dayEvents.length > 0 ? (
        <EventList events={dayEvents} showNote={showNote} handlers={handlers} />
      ) : error ? null : (
        <p className={styles.empty}>{loading ? '불러오는 중' : '이 날은 일정이 없어요.'}</p>
      )}
    </>
  )

  const grid = (cells: Array<Date | null>) => (
    <div className={styles.grid}>
      {WEEKDAYS.map((label) => (
        <span key={label} className={styles.gridWeekday}>{label}</span>
      ))}
      {cells.map((date, index) => {
        if (!date) return <span key={`blank-${index}`} className={styles.cellBlank} />
        const key = dateKey(date)
        return (
          <button
            key={key}
            type="button"
            className={styles.cell}
            aria-pressed={key === selectedKey}
            aria-label={dayLabel(date)}
            data-sunday={date.getDay() === 0}
            data-today={key === todayKey}
            onClick={() => select(date)}
          >
            {date.getDate()}
            <Dots events={eventsOn(key)} small />
          </button>
        )
      })}
    </div>
  )

  return (
    <section className={styles.section} aria-label="일정">
      <div className={styles.top}>
        <div className={styles.head}>
          <h2 className={styles.headTitle}>{monthLabel(selected)}</h2>
          <button
            type="button"
            className={home.textAction}
            data-tone="muted"
            onClick={() => {
              setView('month')
              screen.show()
            }}
          >
            달력 보기
          </button>
        </div>
        <div
          className={styles.strip}
          onTouchStart={(event) => {
            swipeX.current = event.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(event) => {
            const end = event.changedTouches[0]?.clientX
            if (swipeX.current != null && end != null && Math.abs(end - swipeX.current) > 48) {
              select(addDays(selected, end < swipeX.current ? 7 : -7))
            }
            swipeX.current = null
          }}
        >
          {weekOf(selected, 1).map((date) => {
            const key = dateKey(date)
            return (
              <button
                key={key}
                type="button"
                className={styles.stripDay}
                aria-pressed={key === selectedKey}
                aria-label={dayLabel(date)}
                data-today={key === todayKey}
                onClick={() => select(date)}
              >
                <span className={styles.stripWeekday}>{WEEKDAYS[date.getDay()]}</span>
                <span className={styles.stripNum}>{date.getDate()}</span>
                <Dots events={eventsOn(key)} />
              </button>
            )
          })}
        </div>
      </div>
      <div className={styles.card}>
        {agenda()}
        <div className={styles.cardAction}>
          <button type="button" className={home.textAction} onClick={add}>+ 일정 추가</button>
        </div>
      </div>

      {screenOpen
        ? createPortal(
            <div ref={screenRef} className={styles.screen} role="dialog" aria-modal="true" aria-label="일정" tabIndex={-1}>
              <header className={styles.appBar}>
                <button type="button" className={styles.appBack} aria-label="뒤로" onClick={hideScreen}>
                  <MobileIcon name="back" size={24} />
                </button>
                <h2 className={styles.appTitle}>일정</h2>
              </header>
              <div className={styles.screenBody}>
                <div className={styles.calendarCard}>
                  <div className={styles.head}>
                    <h3 className={styles.headTitle}>
                      {view === 'day' ? dayLabel(selected) : monthLabel(view === 'week' ? weekDays[3] : selected)}
                    </h3>
                    <button type="button" className={styles.iconButton} aria-label="이전" onClick={() => shift(-1)}>
                      <MobileIcon name="chevron-left" size={16} />
                    </button>
                    <button type="button" className={styles.todayButton} onClick={() => select(today)}>오늘</button>
                    <button type="button" className={styles.iconButton} aria-label="다음" onClick={() => shift(1)}>
                      <MobileIcon name="chevron-right" size={16} />
                    </button>
                  </div>
                  {view === 'month' ? grid(monthCells(selected)) : null}
                  {view === 'week' ? grid(weekDays) : null}
                </div>
                <div className={styles.agenda}>
                  <div className={styles.agendaHead}>
                    <div className={styles.agendaText}>
                      <h3 className={styles.agendaTitle}>
                        {view === 'week'
                          ? `${weekDays[0].getMonth() + 1}/${weekDays[0].getDate()} ~ ${weekDays[6].getMonth() + 1}/${weekDays[6].getDate()} 일정`
                          : selectedKey === todayKey
                            ? '오늘 일정'
                            : `${dayLabel(selected)} 일정`}
                      </h3>
                      <p className={styles.agendaSub}>{summaryOf(view === 'week' ? weekEvents : dayEvents)}</p>
                    </div>
                    <button type="button" className={home.textAction} onClick={add}>+ 일정 추가</button>
                  </div>
                  {view === 'week' ? (
                    <>
                      {error ? <p className={styles.error} role="alert">{error}</p> : null}
                      {weekDays.map((date) => {
                        const key = dateKey(date)
                        const rows = eventsOn(key)
                        return (
                          <div key={key} className={styles.weekGroup}>
                            <button
                              type="button"
                              className={styles.weekGroupHead}
                              data-sunday={date.getDay() === 0}
                              data-today={key === todayKey}
                              onClick={() => {
                                select(date)
                                setView('day')
                              }}
                            >
                              {dayLabel(date)}
                              {key === todayKey ? <span>오늘</span> : null}
                            </button>
                            {rows.length > 0 ? (
                              <EventList events={rows} handlers={handlers} />
                            ) : (
                              <p className={styles.weekGroupEmpty}>{loading ? '불러오는 중' : '일정 없음'}</p>
                            )}
                          </div>
                        )
                      })}
                    </>
                  ) : (
                    agenda(view === 'day')
                  )}
                </div>
              </div>
              <nav className={styles.bar} aria-label="일정 메뉴">
                <button type="button" className={styles.barBack} aria-label="홈으로 돌아가기" onClick={hideScreen}>
                  <MobileIcon name="bar-back" size={22} />
                </button>
                <div className={styles.barPill} role="tablist" aria-label="일정 보기">
                  {VIEWS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={view === item.id}
                      className={styles.barTab}
                      onClick={() => setView(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <button type="button" className={styles.barAdd} aria-label="일정 추가" onClick={add}>
                  <MobileIcon name="bar-plus" size={24} />
                </button>
              </nav>
            </div>,
            document.body,
          )
        : null}

      {draft ? (
        <ScheduleForm
          draft={draft}
          onClose={() => setDraft(null)}
          onSaved={(date) => {
            setDraft(null)
            setError('')
            setSelectedKey(date)
            setReloadKey((value) => value + 1)
            const next = rangeAround(parseKey(date))
            if (todayKey < next.from || todayKey > next.to) {
              calendarService
                .list(todayKey, todayKey)
                .then((rows) => onTodayOpenCount(rows.filter((event) => !event.done).length))
                .catch(() => {})
            }
            notifyCalendarEventsChanged()
          }}
        />
      ) : null}

      <MobileSheet
        open={detail != null}
        onClose={() => setDetailId(null)}
        label="일정 상세"
        title="일정 상세"
        footer={
          detail ? (
            <MobileActions>
              <MobileButton tone="gray" onClick={() => handlers.onDelete(detail)}>지우기</MobileButton>
              <MobileButton onClick={() => handlers.onEdit(detail)}>수정</MobileButton>
            </MobileActions>
          ) : null
        }
      >
        {detail ? (
          <>
            <div className={styles.detailHead}>
              <div className={styles.detailTitleRow}>
                <span className={`${styles.detailDot} ${styles.toneVar[detail.color ?? 'lesson']}`} />
                <p className={styles.detailTitle}>{eventTitle(detail)}</p>
              </div>
              <p className={styles.agendaSub}>
                {dayLabel(parseKey(detail.event_date))}
                {detail.done ? ' · 완료' : ''}
              </p>
            </div>
            <dl className={styles.detailRows}>
              <div className={styles.detailRow}>
                <dt className={styles.detailLabel}>대상</dt>
                <dd className={styles.detailValue}>{eventAudienceFull(detail) || '대상 없음'}</dd>
              </div>
              <div className={styles.detailRow}>
                <dt className={styles.detailLabel}>내용</dt>
                <dd className={styles.detailValue}>{eventNote(detail) || eventTitle(detail)}</dd>
              </div>
            </dl>
          </>
        ) : null}
      </MobileSheet>

      <MobileDialog
        open={deleteId != null}
        onClose={() => {
          if (!deleting) setDeleteId(null)
        }}
        onConfirm={() => void remove()}
        title="이 일정을 지울까요?"
        description="지운 일정은 캘린더에서 사라져요."
        confirmLabel="지우기"
        tone="danger"
        busy={deleting}
      />
    </section>
  )
}
