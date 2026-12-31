'use client'

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CommonSuggestionItem } from '@/types/commonSuggestion'
import { hasSuggestionContent } from '@/types/commonSuggestion'
import { lessonService } from '@/services/lesson'
import CommonSuggestionPopover from './CommonSuggestionPopover'
import {
  tableWrapStyle,
  tableStyle,
  thStyle,
  tdStyle,
  inputStyle,
  inputCellWrapStyle,
  labelRowStyle,
  addRowButtonStyle,
  removeItemButtonStyle,
  nameInputInlineStyle,
} from './CommonContent.css'
import { itemRef, type ItemSource } from '@/lib/lessonItemRef'
import { reportTutorialAction } from '@/features/tutorial/tutorialEvents'

interface CommonItem {
  id: number
  source: ItemSource
  label: string
}

function GrowingTextarea({
  value,
  onChange,
  onFocus,
  onBlur,
  dataTour,
}: {
  value: string
  onChange: (value: string) => void
  onFocus: () => void
  onBlur?: (value: string) => void
  dataTour?: string
}) {
  const areaRef = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    const parent = area?.parentElement
    if (!area || !parent) return

    const fit = () => {
      area.style.height = '48px'
      const needed = area.scrollHeight
      area.style.height = `${needed > 48 ? needed : 48}px`
    }

    fit()

    let lastWidth = parent.getBoundingClientRect().width
    const observer = new ResizeObserver(() => {
      const width = parent.getBoundingClientRect().width
      if (width === lastWidth) return
      lastWidth = width
      fit()
    })
    observer.observe(parent)
    return () => observer.disconnect()
  }, [value])

  return (
    <textarea
      ref={areaRef}
      className={inputStyle}
      rows={1}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={onFocus}
      onBlur={(e) => {
        const next = e.relatedTarget
        if (next instanceof HTMLElement && next.closest('[role="dialog"]')) return
        onBlur?.(e.target.value)
      }}
      placeholder="내용을 입력해주세요"
      data-tour={dataTour}
    />
  )
}

interface CommonContentSectionProps {
  lessonId: number
  items: CommonItem[]
  values: Record<string, string>
  onChange: (ref: string, value: string) => void
  onAddCommon?: (name: string) => void | Promise<unknown>
  onRemoveItem?: (item: CommonItem) => void
}

export default function CommonContent({
  lessonId,
  items,
  values,
  onChange,
  onAddCommon,
  onRemoveItem,
}: CommonContentSectionProps) {
  const [suggestions, setSuggestions] = useState<CommonSuggestionItem[]>([])
  const [focusedId, setFocusedId] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [newName, setNewName] = useState('')
  const wrapRef = useRef<HTMLDivElement>(null)
  const suggestionAnchorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!lessonId) {
      setSuggestions([])
      return
    }
    let cancelled = false
    lessonService
      .getCommonSuggestions(lessonId)
      .then((res) => {
        if (!cancelled) setSuggestions(res.items)
      })
      .catch(() => {
        if (!cancelled) setSuggestions([])
      })
    return () => {
      cancelled = true
    }
  }, [lessonId])

  const suggestionByItemId = useMemo(() => {
    const m = new Map<number, CommonSuggestionItem>()
    for (const s of suggestions) {
      m.set(s.template_item_id, s)
    }
    return m
  }, [suggestions])

  useEffect(() => {
    const onDocMouseDown = (e: MouseEvent) => {
      const target = e.target
      if (!(target instanceof Node)) return
      if (target instanceof Element && target.closest('[data-suggestion-popover]')) return
      if (!wrapRef.current?.contains(target)) {
        setFocusedId(null)
      }
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [])

  const applyValue = useCallback(
    (itemRefKey: string, value: string) => {
      onChange(itemRefKey, value)
      setFocusedId(null)
      const index = items.findIndex((item) => itemRef(item.source, item.id) === itemRefKey)
      if (index === 0 && value.trim().length >= 2) reportTutorialAction('common-filled')
    },
    [items, onChange],
  )

  const submitNewCommon = async () => {
    const trimmed = newName.trim()
    if (!trimmed || !onAddCommon) return
    await onAddCommon(trimmed)
    setNewName('')
    setIsAdding(false)
  }

  return (
    <div ref={wrapRef}>
      <div className={tableWrapStyle}>
      <table className={tableStyle}>
        <tbody>
          {items.map((item, index) => {
            const refKey = itemRef(item.source, item.id)
            const current = values[refKey] ?? ''
            const isEmpty = !current.trim()
            const suggestion =
              item.source === 'template' ? suggestionByItemId.get(item.id) : undefined
            const showPopover =
              focusedId === refKey && isEmpty && suggestion && hasSuggestionContent(suggestion)

            return (
              <tr key={refKey}>
                <th className={thStyle}>
                  <div className={labelRowStyle}>
                    <span>{item.label}</span>
                    {onRemoveItem ? (
                      <button
                        type="button"
                        className={removeItemButtonStyle}
                        aria-label={`${item.label} 항목 제거`}
                        onClick={() => onRemoveItem(item)}
                      >
                        ×
                      </button>
                    ) : null}
                  </div>
                </th>
                <td className={tdStyle}>
                  <div
                    className={inputCellWrapStyle}
                    ref={focusedId === refKey ? suggestionAnchorRef : undefined}
                  >
                    <GrowingTextarea
                      value={current}
                      dataTour={index === 0 ? 'lesson-common' : undefined}
                      onChange={(next) => onChange(refKey, next)}
                      onBlur={(next) => {
                        if (index === 0 && next.trim().length >= 2) reportTutorialAction('common-filled')
                      }}
                      onFocus={() => setFocusedId(refKey)}
                    />
                    {showPopover && suggestion ? (
                      <CommonSuggestionPopover
                        suggestion={suggestion}
                        anchorRef={suggestionAnchorRef}
                        onApplyLastClass={(value) => applyValue(refKey, value)}
                        onApplySuggestion={(value) => applyValue(refKey, value)}
                      />
                    ) : null}
                  </div>
                </td>
              </tr>
            )
          })}
          {isAdding ? (
            <tr>
              <th className={thStyle}>
                <input
                  className={nameInputInlineStyle}
                  value={newName}
                  placeholder="항목 이름"
                  autoFocus
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') void submitNewCommon()
                    if (e.key === 'Escape') {
                      setIsAdding(false)
                      setNewName('')
                    }
                  }}
                  onBlur={() => {
                    if (newName.trim()) void submitNewCommon()
                    else setIsAdding(false)
                  }}
                />
              </th>
              <td className={tdStyle} />
            </tr>
          ) : null}
        </tbody>
      </table>
      </div>
      {onAddCommon ? (
        <button type="button" className={addRowButtonStyle} onClick={() => setIsAdding(true)}>
          + 항목 추가
        </button>
      ) : null}
    </div>
  )
}
