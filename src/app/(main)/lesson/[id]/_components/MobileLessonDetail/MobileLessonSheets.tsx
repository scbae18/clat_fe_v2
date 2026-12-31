'use client'

import { useState } from 'react'
import { MobileActions, MobileButton, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import {
  MobileCheckRow,
  MobileChoiceCard,
  MobileNotice,
  MobileSearch,
  MobileSmallButton,
} from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { useEnrollStudentsModal } from '@/hooks/student/useEnrollStudentsModal'
import type { CreateLessonAdhocItemBody } from '@/services/lesson'
import { mapFormToAdhocBody } from '../LessonTableSection/lessonTableUtils'
import * as styles from './MobileLessonDetail.css'

const TYPES = [
  { id: 'number', name: '점수형', desc: '예: 시험·쪽지시험' },
  { id: 'text', name: '텍스트형', desc: '예: 메모, 숙제 범위' },
  { id: 'choice', name: '선택형', desc: '선택지를 직접 만들어요' },
  { id: 'completion', name: '완료형', desc: '완료 / 미완료' },
]

export function MobileAddItemSheet({
  onAdd,
  onAddItem,
  tour = false,
  onClose,
}: {
  onAdd?: (body: CreateLessonAdhocItemBody) => Promise<void>
  /** 템플릿 편집처럼 고른 값을 그대로 받을 때 쓴다. */
  onAddItem?: (label: string, type: string, choices?: string[]) => void
  tour?: boolean
  onClose: () => void
}) {
  const [label, setLabel] = useState('')
  const [type, setType] = useState<string | null>(null)
  const [choices, setChoices] = useState<string[]>([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)

  const addChoice = (value: string) => {
    const next = value.trim()
    if (next) setChoices((prev) => [...prev, next])
    setDraft('')
  }
  const submit = async () => {
    if (!label.trim() || !type || busy) return
    const finalChoices = type === 'choice' ? [...choices, ...(draft.trim() ? [draft.trim()] : [])] : undefined
    setBusy(true)
    try {
      if (onAddItem) onAddItem(label.trim(), type, finalChoices)
      else await onAdd?.(mapFormToAdhocBody(label.trim(), type, finalChoices))
      onClose()
    } catch {
      /* 실패 안내는 훅이 띄운다. */
    } finally {
      setBusy(false)
    }
  }

  return (
    <MobileSheet
      open
      onClose={onClose}
      label="항목 추가"
      title="항목 추가"
      footer={
        <MobileActions>
          <MobileButton tone="gray" onClick={onClose}>
            취소
          </MobileButton>
          <MobileButton disabled={!label.trim() || !type || busy} onClick={() => void submit()}>
            추가
          </MobileButton>
        </MobileActions>
      }
    >
      <label className={kit.field}>
        <span className={kit.fieldLabel}>항목 이름</span>
        <input
          className={kit.input}
          data-strong="true"
          value={label}
          placeholder="예) 금요일 과제"
          onChange={(event) => setLabel(event.target.value)}
        />
      </label>
      <div className={kit.group}>
        <p className={kit.fieldLabel}>항목 타입</p>
        <div className={kit.cardGrid} role="radiogroup" aria-label="항목 타입">
          {TYPES.map((item) => (
            <MobileChoiceCard
              key={item.id}
              on={type === item.id}
              title={item.name}
              text={item.desc}
              tour={tour ? `template-type-${item.id}` : undefined}
              onSelect={() => setType(item.id)}
            />
          ))}
        </div>
      </div>
      {type === 'choice' ? (
        <div className={kit.group}>
          <p className={kit.fieldLabel}>선택지</p>
          {choices.length > 0 ? (
            <div className={kit.chips}>
              {choices.map((choice, index) => (
                <button
                  key={index}
                  type="button"
                  className={styles.extraTag}
                  aria-label={`${choice} 삭제`}
                  onClick={() => setChoices((prev) => prev.filter((_, i) => i !== index))}
                >
                  {choice}
                  <MobileIcon name="close" size={14} />
                </button>
              ))}
            </div>
          ) : null}
          <div className={styles.inline}>
            <input
              className={kit.input}
              data-size="sm"
              value={draft}
              placeholder="쉼표로 구분"
              aria-label="선택지 입력"
              onChange={(event) => {
                const value = event.target.value
                if (value.endsWith(',')) addChoice(value.slice(0, -1))
                else setDraft(value)
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing) addChoice(draft)
              }}
            />
            <MobileSmallButton tone="soft" disabled={!draft.trim()} onClick={() => addChoice(draft)}>
              추가
            </MobileSmallButton>
          </div>
        </div>
      ) : null}
      {type === 'number' ? (
        <MobileNotice tone="brand" title="점수형은 이런 기능을 지원해요">
          {'· 수업 입력 화면에서 반 평균·최고점을 바로 확인해요\n· 학습 대시보드에서 점수 변화를 보여줘요'}
        </MobileNotice>
      ) : null}
      {type === 'completion' ? (
        <MobileNotice tone="brand" title="완료형은 이런 기능을 지원해요">
          {'· 미완료 학생 자동 분류\n· 학생 관리 탭에서 한눈에 확인'}
        </MobileNotice>
      ) : null}
    </MobileSheet>
  )
}

export function MobileAddStudentsSheet({
  open,
  currentIds,
  onClose,
  onConfirm,
}: {
  open: boolean
  currentIds: number[]
  onClose: () => void
  onConfirm: (ids: number[], picked?: Array<{ id: number; phone?: string }>) => void
}) {
  const enroll = useEnrollStudentsModal({
    isOpen: open,
    currentStudentIds: currentIds,
    disableExisting: true,
    onClose,
    onConfirm,
  })
  return (
    <MobileSheet
      open={open}
      onClose={enroll.handleClose}
      label="학생 추가"
      title="학생 추가"
      subtitle="이 수업 명단에만 추가돼요. 반 명단은 바뀌지 않아요."
      footer={
        <MobileActions>
          <MobileButton tone="gray" onClick={enroll.handleClose}>
            취소
          </MobileButton>
          <MobileButton disabled={!enroll.canSubmit} onClick={enroll.handleConfirm}>
            {enroll.selectedIds.length}명 추가
          </MobileButton>
        </MobileActions>
      }
    >
      <MobileSearch value={enroll.search} onChange={enroll.setSearch} placeholder="학생 이름 또는 학교명 입력" />
      {enroll.filtered.length === 0 ? (
        <p className={kit.empty}>검색 결과가 없어요</p>
      ) : (
        <div className={kit.checkList}>
          {enroll.filtered.map((student) => {
            const existing = enroll.isExisting(student.id)
            const classes = (student.classes ?? []).map((item) => item.name).filter(Boolean)
            const meta = [student.school_name?.trim(), student.grade?.trim(), ...classes].filter(Boolean).join(', ')
            return (
              <MobileCheckRow
                key={student.id}
                on={!existing && enroll.selectedIds.includes(student.id)}
                disabled={existing}
                name={student.name}
                meta={existing ? '이미 추가된 학생' : meta}
                onToggle={() => enroll.toggleSelect(student.id)}
              />
            )
          })}
        </div>
      )}
    </MobileSheet>
  )
}
