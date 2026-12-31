'use client'

import { useEffect, useState } from 'react'
import { MobileActions, MobileButton, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileGrowText, MobileIconButton, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { reportTutorialAction } from '@/features/tutorial/tutorialEvents'
import { itemRef, type ItemSource } from '@/lib/lessonItemRef'
import { lessonService } from '@/services/lesson'
import { hasSuggestionContent, type CommonSuggestionItem } from '@/types/commonSuggestion'
import { buildOptions } from '../CommonContent/CommonSuggestionPopover'
import * as styles from './MobileLessonDetail.css'

interface CommonItem {
  id: number
  source: ItemSource
  label: string
}

interface Props {
  lessonId: number
  items: CommonItem[]
  values: Record<string, string>
  onChange: (ref: string, value: string) => void
  onAdd: (name: string, value: string) => Promise<boolean>
  onRemove: (item: CommonItem) => void
}

export default function MobileCommonContent({ lessonId, items, values, onChange, onAdd, onRemove }: Props) {
  const [suggestions, setSuggestions] = useState<CommonSuggestionItem[]>([])
  const [focused, setFocused] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [content, setContent] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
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

  const closeAdd = () => {
    setAdding(false)
    setName('')
    setContent('')
  }
  const submit = async () => {
    if (!name.trim() || busy) return
    setBusy(true)
    try {
      if (await onAdd(name.trim(), content)) closeAdd()
    } catch {
      /* 실패 안내는 훅이 띄운다. */
    } finally {
      setBusy(false)
    }
  }
  const report = (index: number, value: string) => {
    if (index === 0 && value.trim().length >= 2) reportTutorialAction('common-filled')
  }

  return (
    <section className={styles.section}>
      <div className={styles.headCopy}>
        <h2 className={styles.heading}>공통 내용</h2>
        <p className={styles.hint}>모든 학생의 알림톡에 같이 들어가요.</p>
      </div>
      <div className={styles.commonList}>
        {items.map((item, index) => {
          const ref = itemRef(item.source, item.id)
          const value = values[ref] ?? ''
          const suggestion =
            item.source === 'template' ? suggestions.find((row) => row.template_item_id === item.id) : undefined
          const apply = (next: string) => {
            onChange(ref, next)
            setFocused(null)
            report(index, next)
          }
          const options =
            focused === ref && !value.trim() && suggestion && hasSuggestionContent(suggestion)
              ? buildOptions(suggestion, apply, apply)
              : []
          return (
            <div
              key={ref}
              className={styles.commonCard}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null)
              }}
            >
              <div className={styles.commonTop}>
                <span className={styles.commonLabel}>{item.label}</span>
                <MobileIconButton icon="close" label={`${item.label} 항목 제거`} onClick={() => onRemove(item)} />
              </div>
              <MobileGrowText
                value={value}
                placeholder="내용을 입력해 주세요"
                aria-label={item.label}
                data-tour={index === 0 ? 'lesson-common' : undefined}
                onChange={(event) => onChange(ref, event.target.value)}
                onFocus={() => setFocused(ref)}
                onBlur={(event) => report(index, event.target.value)}
              />
              {options.length > 0 ? (
                <div className={styles.suggestions} role="group" aria-label="빠른 입력 제안">
                  <p className={styles.suggestionTitle}>빠른 입력 · 누르면 바로 채워져요</p>
                  {options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={styles.suggestion}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={option.onApply}
                    >
                      <span className={styles.suggestionMeta}>
                        {option.kindLabel ? (
                          <span className={styles.suggestionKind}>
                            {option.showAiAssistant ? `AI 조교 · ${option.kindLabel}` : option.kindLabel}
                          </span>
                        ) : null}
                        {option.meta ? <span>{option.meta}</span> : null}
                      </span>
                      <span className={styles.suggestionText}>{option.preview}</span>
                      {option.subPreview ? <span className={styles.suggestionSub}>{option.subPreview}</span> : null}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          )
        })}
        <div className={styles.addRow}>
          <MobileTextButton icon="plus-16" onClick={() => setAdding(true)}>
            항목 추가
          </MobileTextButton>
        </div>
      </div>

      <MobileSheet
        open={adding}
        onClose={closeAdd}
        label="공통 항목 추가"
        footer={
          <MobileActions>
            <MobileButton tone="gray" onClick={closeAdd}>
              취소
            </MobileButton>
            <MobileButton disabled={!name.trim() || busy} onClick={() => void submit()}>
              확인
            </MobileButton>
          </MobileActions>
        }
      >
        <div className={styles.form}>
          <label className={kit.field}>
            <span className={kit.fieldLabel}>항목 이름</span>
            <input
              className={kit.input}
              data-strong="true"
              value={name}
              placeholder="예) 전달 사항"
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className={kit.field}>
            <span className={kit.fieldLabel}>내용</span>
            <input
              className={kit.input}
              value={content}
              placeholder="내용을 입력해 주세요"
              onChange={(event) => setContent(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing) void submit()
              }}
            />
          </label>
        </div>
      </MobileSheet>
    </section>
  )
}
