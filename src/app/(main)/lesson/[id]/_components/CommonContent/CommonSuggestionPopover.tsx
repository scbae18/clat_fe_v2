'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import type { CommonSuggestionItem } from '@/types/commonSuggestion'
import { getSuggestionApplyValue, overlapsWithAnalysisSuggestion } from '@/types/commonSuggestion'
import { colors } from '@/styles/tokens/colors'
import {
  popoverStyle,
  popoverCardStyle,
  popoverTailStyle,
  popoverHeaderStyle,
  popoverHeaderTitleStyle,
  popoverHeaderHintStyle,
  optionListStyle,
  optionCardStyle,
  optionBodyStyle,
  optionCardTopStyle,
  optionKindRowStyle,
  optionKindLabelStyle,
  optionAiAssistantBadgeStyle,
  optionMetaStyle,
  optionPreviewStyle,
  optionSubPreviewStyle,
} from './CommonSuggestionPopover.css'

function SparkleIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2l1.4 4.6L18 8l-4.6 1.4L12 14l-1.4-4.6L6 8l4.6-1.4L12 2zM5 16l.8 2.6L8.4 19.4 5.8 20.2 5 23l-.8-2.8L1.6 19.4 4.2 18.6 5 16zm14 0l.8 2.6 2.6.8-2.6.8-.8 2.8-.8-2.8-2.6-.8 2.6-.8.8-2.6z"
        fill="currentColor"
      />
    </svg>
  )
}

interface CommonSuggestionPopoverProps {
  suggestion: CommonSuggestionItem
  anchorRef: RefObject<HTMLElement | null>
  onApplyLastClass: (value: string) => void
  onApplySuggestion: (value: string) => void
}

interface SuggestionOption {
  id: string
  kindLabel?: string
  showAiAssistant?: boolean
  meta?: string
  preview: string
  subPreview?: string
  onApply: () => void
}

function PopoverTail() {
  return (
    <svg className={popoverTailStyle} width={24} height={15} viewBox="0 0 24 15" fill="none" aria-hidden>
      <path d="M0 0L12 15L24 0H0Z" fill={colors.white} />
      <path d="M0 0L12 15L24 0" stroke="currentColor" />
    </svg>
  )
}

export function buildOptions(
  suggestion: CommonSuggestionItem,
  onApplyLastClass: (value: string) => void,
  onApplySuggestion: (value: string) => void
): SuggestionOption[] {
  const options: SuggestionOption[] = []

  const lastClassValue = suggestion.last_class_value?.trim()
  const suggestionValue = getSuggestionApplyValue(suggestion)
  const isLiteral = suggestion.mode === 'literal'
  const isPattern = suggestion.mode === 'pattern'
  const patternTemplate = suggestion.pattern_template?.trim()
  const patternExample = suggestion.pattern_example?.trim()

  const overlaps =
    lastClassValue != null &&
    suggestion.mode !== 'none' &&
    overlapsWithAnalysisSuggestion(lastClassValue, suggestion)

  const analysisOption: SuggestionOption | null =
    suggestion.mode !== 'none' && suggestionValue
      ? {
          id: 'analysis',
          kindLabel: isLiteral ? '내용 추천' : '자주 쓰는 형식',
          showAiAssistant: true,
          meta: suggestion.source_label,
          preview: isLiteral ? suggestion.suggested_value! : (patternTemplate ?? suggestionValue),
          subPreview: isPattern && patternExample ? `예: ${patternExample}` : undefined,
          onApply: () => onApplySuggestion(suggestionValue),
        }
      : null

  if (analysisOption && overlaps) {
    options.push(analysisOption)
    return options
  }

  if (lastClassValue) {
    options.push({
      id: 'last-class',
      meta: suggestion.last_class_source_label,
      preview: lastClassValue,
      onApply: () => onApplyLastClass(lastClassValue),
    })
  }

  if (analysisOption) {
    options.push(analysisOption)
  }

  return options
}

export default function CommonSuggestionPopover({
  suggestion,
  anchorRef,
  onApplyLastClass,
  onApplySuggestion,
}: CommonSuggestionPopoverProps) {
  const options = buildOptions(suggestion, onApplyLastClass, onApplySuggestion)
  const panelRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const place = useCallback(() => {
    const anchor = anchorRef.current
    const panel = panelRef.current
    if (!anchor || !panel) return
    const rect = anchor.getBoundingClientRect()
    const width = panel.offsetWidth
    const height = panel.offsetHeight
    const margin = 8
    const gap = 20
    const tailWidth = 24
    const left = Math.min(Math.max(margin, rect.left), window.innerWidth - width - margin)
    const below = rect.bottom + gap
    const above = rect.top - height - gap
    const placeAbove = below + height > window.innerHeight - margin && above >= margin
    let top = placeAbove ? above : below
    if (top + height > window.innerHeight - margin)
      top = Math.max(margin, window.innerHeight - margin - height)
    if (top < margin) top = margin
    const arrow = Math.min(
      Math.max(16, rect.left + 33 - left),
      Math.max(16, width - tailWidth - 16),
    )
    panel.style.setProperty('--suggestion-x', `${left}px`)
    panel.style.setProperty('--suggestion-y', `${top}px`)
    panel.style.setProperty('--suggestion-arrow-x', `${arrow}px`)
    panel.dataset.placement = top + height <= rect.top ? 'above' : 'below'
  }, [anchorRef])

  useLayoutEffect(() => {
    if (!mounted || options.length === 0) return
    place()
  }, [mounted, options.length, place])

  useEffect(() => {
    if (!mounted || options.length === 0) return
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [mounted, options.length, place])

  if (!mounted || options.length === 0) return null

  return createPortal(
    <div
      ref={panelRef}
      className={popoverStyle}
      role="listbox"
      aria-label="빠른 입력 제안"
      data-suggestion-popover=""
      onMouseDown={(e) => {
        e.preventDefault()
        e.stopPropagation()
      }}
    >
      <div className={popoverCardStyle}>
        <header className={popoverHeaderStyle}>
          <p className={popoverHeaderTitleStyle}>✦ 빠른 입력</p>
          <p className={popoverHeaderHintStyle}>원하는 항목을 누르면 바로 채워집니다</p>
        </header>

        <div className={optionListStyle}>
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              role="option"
              className={optionCardStyle}
              onClick={option.onApply}
            >
              <div className={optionBodyStyle}>
                {option.kindLabel || option.meta ? (
                  <div className={optionCardTopStyle}>
                    {option.kindLabel ? (
                      <div className={optionKindRowStyle}>
                        <span className={optionKindLabelStyle}>{option.kindLabel}</span>
                        {option.showAiAssistant ? (
                          <span className={optionAiAssistantBadgeStyle}>
                            <SparkleIcon size={12} />
                            AI 조교
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                    {option.meta ? <span className={optionMetaStyle}>{option.meta}</span> : null}
                  </div>
                ) : null}
                <p className={optionPreviewStyle}>{option.preview}</p>
                {option.subPreview ? (
                  <p className={optionSubPreviewStyle}>{option.subPreview}</p>
                ) : null}
              </div>
            </button>
          ))}
        </div>
      </div>
      <PopoverTail />
    </div>,
    document.body
  )
}
