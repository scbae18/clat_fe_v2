'use client'

import { useEffect, useRef, useState } from 'react'
import { MobileIcon } from '@/components/mobile/MobileUi'
import type { CalendarEvent } from '@/types/calendar'
import { eventAudience, eventNote, eventTitle } from './schedule'
import * as styles from './MobileSchedule.css'

export interface EventHandlers {
  onToggle: (event: CalendarEvent) => void
  onOpen: (event: CalendarEvent) => void
  onEdit: (event: CalendarEvent) => void
  onDelete: (event: CalendarEvent) => void
}

export default function EventList({
  events,
  showNote = false,
  handlers,
}: {
  events: CalendarEvent[]
  showNote?: boolean
  handlers: EventHandlers
}) {
  const [menuId, setMenuId] = useState<number | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (menuId == null) return
    const onOutside = (event: PointerEvent) => {
      const target = event.target
      if (target instanceof Element && target.closest(`[data-event-menu="${menuId}"]`)) return
      if (target instanceof Node && menuRef.current?.contains(target)) return
      setMenuId(null)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      setMenuId(null)
    }
    document.addEventListener('pointerdown', onOutside)
    window.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('pointerdown', onOutside)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [menuId])

  return (
    <ul className={styles.list}>
      {events.map((event) => {
        const title = eventTitle(event)
        const audience = eventAudience(event)
        const note = showNote ? eventNote(event) : ''
        const open = menuId === event.id
        return (
          <li key={event.id} className={styles.item} data-done={event.done ? 'true' : 'false'}>
            <div className={styles.itemMain}>
              <button
                type="button"
                className={styles.check}
                aria-pressed={event.done}
                aria-label={event.done ? `${title} 체크 해제` : `${title} 체크`}
                onClick={() => handlers.onToggle(event)}
              >
                {event.done ? <MobileIcon name="check-16" size={16} /> : <span className={styles.checkOff} />}
              </button>
              <button type="button" className={styles.itemCopy} onClick={() => handlers.onOpen(event)}>
                <span className={styles.itemTitle}>{title}</span>
                {audience ? <span className={styles.itemMeta}>{audience}</span> : null}
                {note ? <span className={styles.itemNote}>{note}</span> : null}
              </button>
            </div>
            <button
              type="button"
              className={styles.itemMore}
              data-event-menu={event.id}
              aria-label={`${title} 메뉴`}
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setMenuId(open ? null : event.id)}
            >
              <MobileIcon name="more" size={16} />
            </button>
            {open ? (
              <div ref={menuRef} className={styles.menu} role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className={styles.menuItem}
                  onClick={() => {
                    setMenuId(null)
                    handlers.onEdit(event)
                  }}
                >
                  수정
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className={styles.menuItem}
                  data-tone="danger"
                  onClick={() => {
                    setMenuId(null)
                    handlers.onDelete(event)
                  }}
                >
                  지우기
                </button>
              </div>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
