'use client'

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import DotsIcon from '@/assets/icons/icon-dots-vertical.svg'
import CheckboxOnIcon from './checkbox-on.svg'
import {
  moreButtonStyle,
  moreMenuCheckOffStyle,
  moreMenuCheckOnStyle,
  moreMenuDangerStyle,
  moreMenuItemStyle,
  moreMenuStyle,
} from './LessonTable.css'

export type MoreMenuItem = {
  id: string
  label: string
  tone?: 'danger'
  checked?: boolean
  onSelect: () => void
}

interface MoreMenuProps {
  label: string
  items: MoreMenuItem[]
  buttonClassName?: string
}

export function MoreMenu({ label, items, buttonClassName }: MoreMenuProps) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ top: 0, left: 0 })
  const menuId = useId()

  const place = () => {
    const el = buttonRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const width = 178
    const left = Math.min(Math.max(8, rect.right - width), window.innerWidth - width - 8)
    setPos({ top: rect.bottom + 4, left })
  }

  useEffect(() => {
    if (!open) return
    const onMove = () => place()
    place()
    const onDoc = (event: MouseEvent) => {
      const target = event.target as Node
      if (buttonRef.current?.contains(target) || menuRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', onDoc)
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onMove, true)
    window.addEventListener('resize', onMove)
    return () => {
      window.removeEventListener('mousedown', onDoc)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onMove, true)
      window.removeEventListener('resize', onMove)
    }
  }, [open])

  if (items.length === 0) return null

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={buttonClassName ? `${moreButtonStyle} ${buttonClassName}` : moreButtonStyle}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <DotsIcon width={16} height={16} />
      </button>
      {open
        ? createPortal(
            <div
              ref={menuRef}
              id={menuId}
              role="menu"
              className={moreMenuStyle}
              style={
                {
                  '--more-menu-top': `${pos.top}px`,
                  '--more-menu-left': `${pos.left}px`,
                } as CSSProperties
              }
            >
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role={item.checked === undefined ? 'menuitem' : 'menuitemcheckbox'}
                  aria-checked={item.checked}
                  className={item.tone === 'danger' ? moreMenuDangerStyle : moreMenuItemStyle}
                  onClick={() => {
                    item.onSelect()
                    setOpen(false)
                  }}
                >
                  <span>{item.label}</span>
                  {item.checked === undefined ? null : item.checked ? (
                    <CheckboxOnIcon className={moreMenuCheckOnStyle} width={16} height={16} />
                  ) : (
                    <span className={moreMenuCheckOffStyle} aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
