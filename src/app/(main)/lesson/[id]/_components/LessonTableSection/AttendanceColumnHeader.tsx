'use client'

import { useEffect, useRef, useState } from 'react'
import CloseIcon from '@/assets/icons/icon-close.svg'
import ConfirmModal from '@/components/common/ConfirmModal'
import useDisclosure from '@/hooks/useDisclosure'
import {
  MAX_ATTENDANCE_EXTRA_LABEL_LENGTH,
  MAX_ATTENDANCE_EXTRA_OPTIONS,
} from '@/lib/attendanceLabels'
import {
  attendanceExtraChipRemoveStyle,
  attendanceExtraChipStyle,
  attendanceExtraInputStyle,
  attendanceExtraRowStyle,
  attendanceThInnerStyle,
  attendanceThStyle,
  attendanceHeaderTopStyle,
  colHeaderNameStyle,
  columnHeaderActionsStyle,
  miniActionRecipe,
} from './LessonTable.css'
import { MoreMenu } from './MoreMenu'

type ExtraOption = { id: number; label: string }

interface AttendanceColumnHeaderProps {
  extraOptions: ExtraOption[]
  allAttend: boolean
  onToggleAllAttend: () => void
  onAddOption?: (label: string) => void
  onRemoveOption?: (optionId: number, label: string) => void
  showAllAttend?: boolean
}

export function AttendanceColumnHeader({
  extraOptions,
  allAttend,
  onToggleAllAttend,
  onAddOption,
  onRemoveOption,
  showAllAttend = true,
}: AttendanceColumnHeaderProps) {
  const [draft, setDraft] = useState('')
  const [isAdding, setIsAdding] = useState(false)
  const [pending, setPending] = useState<ExtraOption | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const confirmModal = useDisclosure()
  const canAdd = Boolean(onAddOption) && extraOptions.length < MAX_ATTENDANCE_EXTRA_OPTIONS

  useEffect(() => {
    if (isAdding) inputRef.current?.focus()
  }, [isAdding])

  const closeAdd = () => {
    setIsAdding(false)
    setDraft('')
  }

  const startAdd = () => {
    setIsAdding(true)
    inputRef.current?.focus()
  }

  const submitDraft = () => {
    const label = draft.trim()
    if (!label) {
      closeAdd()
      return
    }
    if (!onAddOption) return
    onAddOption(label)
    setDraft('')
  }

  return (
    <th className={attendanceThStyle} data-tour="lesson-col-attendance">
      <div className={attendanceThInnerStyle}>
        <div className={attendanceHeaderTopStyle}>
          <span className={colHeaderNameStyle}>출결</span>
          <div className={columnHeaderActionsStyle}>
            {showAllAttend ? (
              <button
                type="button"
                className={miniActionRecipe({ on: allAttend })}
                aria-pressed={allAttend}
                onClick={onToggleAllAttend}
              >
                전체 출석
              </button>
            ) : null}
            {canAdd ? (
              <MoreMenu
                label="출결 더보기"
                items={[{ id: 'add', label: '추가', onSelect: startAdd }]}
              />
            ) : null}
          </div>
        </div>
        {extraOptions.length > 0 || isAdding ? (
          <div className={attendanceExtraRowStyle}>
            {extraOptions.map((opt) => (
              <span key={opt.id} className={attendanceExtraChipStyle}>
                {opt.label}
                {onRemoveOption ? (
                  <button
                    type="button"
                    className={attendanceExtraChipRemoveStyle}
                    aria-label={`${opt.label} 삭제`}
                    onClick={() => {
                      setPending(opt)
                      confirmModal.open()
                    }}
                  >
                    <CloseIcon width={12} height={12} />
                  </button>
                ) : null}
              </span>
            ))}
            {isAdding && canAdd ? (
              <input
                ref={inputRef}
                className={attendanceExtraInputStyle}
                value={draft}
                maxLength={MAX_ATTENDANCE_EXTRA_LABEL_LENGTH}
                placeholder="선택지 이름"
                aria-label="출결 선택지 이름"
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault()
                    closeAdd()
                    return
                  }
                  if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                    e.preventDefault()
                    submitDraft()
                  }
                }}
                onBlur={() => {
                  if (draft.trim() === '') closeAdd()
                }}
              />
            ) : null}
          </div>
        ) : null}
      </div>
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() => {
          confirmModal.close()
          setPending(null)
        }}
        onConfirm={() => {
          if (pending && onRemoveOption) onRemoveOption(pending.id, pending.label)
          confirmModal.close()
          setPending(null)
        }}
        title="이 선택지를 삭제할까요?"
        descriptions={[
          pending
            ? `'${pending.label}'을 쓰는 학생 출결은 비워집니다.`
            : '선택한 출결 값이 비워질 수 있어요.',
        ]}
        confirmLabel="삭제"
        confirmVariant="danger"
      />
    </th>
  )
}
