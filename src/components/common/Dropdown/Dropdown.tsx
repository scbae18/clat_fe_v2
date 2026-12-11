'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import ChevronDownIcon from '@/assets/icons/icon-chevron-down.svg'
import {
  containerStyle,
  triggerStyle,
  triggerActiveStyle,
  triggerToggleStyle,
  triggerToggleSelectedStyle,
  menuStyle,
  menuLabelStyle,
  optionStyle,
  optionSelectedStyle,
  chevronStyle,
  chevronOpenStyle,
  triggerNoBorderStyle,
  triggerFullWidthStyle,
  containerFullWidthStyle,
  menuNoBorderStyle,
  triggerLabelStyle,
} from './Dropdown.css'

interface DropdownOption {
  label: string
  value: string
}

interface DropdownProps {
  options: DropdownOption[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  menuLabel?: string
  triggerClassName?: string
  noBorder?: boolean
  fullWidth?: boolean
  appearance?: 'field' | 'toggle'
  ariaLabel?: string
}

export default function Dropdown({
  options,
  value,
  onChange,
  placeholder = '선택',
  menuLabel,
  triggerClassName,
  noBorder = false,
  fullWidth = false,
  appearance = 'field',
  ariaLabel,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const selectedOption = options.find((opt) => opt.value === value)
  const isSelected = !!selectedOption
  const selectedLabel = selectedOption ? selectedOption.label : placeholder

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (containerRef.current?.contains(target) || menuRef.current?.contains(target)) return
      setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useLayoutEffect(() => {
    if (!isOpen) return
    const place = () => {
      const trigger = containerRef.current
      const menu = menuRef.current
      if (!trigger || !menu) return
      const rect = trigger.getBoundingClientRect()
      const gap = 8
      const natural = menu.scrollHeight
      const spaceBelow = window.innerHeight - rect.bottom - gap
      const spaceAbove = rect.top - gap
      const openUp = spaceBelow < natural && spaceAbove > spaceBelow
      const available = openUp ? spaceAbove : spaceBelow
      const maxHeight = Math.min(natural, Math.max(available, 120))
      menu.style.maxHeight = `${maxHeight}px`
      menu.style.minWidth = `${rect.width}px`
      menu.style.width = 'max-content'
      menu.style.maxWidth = `${Math.max(rect.width, window.innerWidth - 16)}px`
      const height = Math.min(natural, maxHeight)
      const menuWidth = menu.offsetWidth
      let left = rect.left
      if (left + menuWidth > window.innerWidth - 8) {
        left = Math.max(8, window.innerWidth - 8 - menuWidth)
      }
      let top = openUp ? rect.top - gap - height : rect.bottom + gap
      if (top + height > window.innerHeight - 8) top = Math.max(8, window.innerHeight - 8 - height)
      if (top < 8) top = 8
      menu.style.left = `${left}px`
      menu.style.top = `${top}px`
    }
    place()
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
    }
  }, [isOpen, options.length, value])

  return (
    <div
      className={[containerStyle, fullWidth ? containerFullWidthStyle : ''].join(' ').trim()}
      ref={containerRef}
    >
      <button
        type="button"
        className={[
          appearance === 'toggle' ? triggerToggleStyle : triggerStyle,
          appearance === 'toggle' && isSelected ? triggerToggleSelectedStyle : '',
          appearance === 'field' && noBorder ? triggerNoBorderStyle : '',
          appearance === 'field' && fullWidth ? triggerFullWidthStyle : '',
          appearance === 'field' && isSelected ? triggerActiveStyle : '',
          triggerClassName ?? '',
        ]
          .join(' ')
          .trim()}
        onClick={() => setIsOpen((prev) => !prev)}
        title={selectedLabel}
        aria-label={ariaLabel}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <span className={appearance === 'toggle' ? undefined : triggerLabelStyle}>{selectedLabel}</span>
        <ChevronDownIcon
          width={16}
          height={16}
          className={`${chevronStyle}${isOpen ? ` ${chevronOpenStyle}` : ''}`}
        />
      </button>
      {isOpen
        ? createPortal(
            <div
              ref={menuRef}
              className={[menuStyle, noBorder ? menuNoBorderStyle : ''].join(' ').trim()}
            >
              {menuLabel && <div className={menuLabelStyle}>{menuLabel}</div>}
              {options.map((opt) => (
                <div
                  key={opt.value}
                  className={`${optionStyle}${opt.value === value ? ` ${optionSelectedStyle}` : ''}`}
                  onClick={() => {
                    onChange(opt.value)
                    setIsOpen(false)
                  }}
                >
                  {opt.label}
                </div>
              ))}
            </div>,
            document.body,
          )
        : null}
    </div>
  )
}
