'use client'

import type { LessonStudent } from '@/types/lessonStudent'
import type { LessonItemDetail } from '@/services/lesson'
import {
  dynamicColThStyle,
  dynamicColThTopStyle,
  columnHeaderStyle,
  columnHeaderTopStyle,
  scoreHeaderTopStyle,
  scoreHeaderNameStyle,
  columnHeaderActionsStyle,
  columnCommentInputStyle,
  colHeaderNameStyle,
  scoreMetricStyle,
  scoreMetricGroupStyle,
  scoreMaxInputStyle,
  miniActionRecipe,
} from './LessonTable.css'
import { MoreMenu } from './MoreMenu'
import {
  applyScoreMaxToAllStudents,
  applyScoreNoteToAllStudents,
  applyCompleteNoteToAllStudents,
  applyValueNoteToAllStudents,
  getScoreColumnAverage,
  getScoreColumnMax,
  getScoreColumnNote,
  getCompleteColumnNote,
  getValueColumnNote,
  isScoreItem,
  isCompleteItem,
  isValueNoteItem,
} from './lessonTableUtils'
import { canMarkLessonItemPartial } from '@/lib/lessonProgress'

interface DynamicColumnHeaderProps {
  item: LessonItemDetail
  students: LessonStudent[]
  onChange: (students: LessonStudent[]) => void
  canRemove: boolean
  onRemoveColumn?: (item: LessonItemDetail) => void
  onTogglePartial?: (item: LessonItemDetail, isPartial: boolean) => void
  allComplete?: boolean
  onToggleAllComplete?: (item: LessonItemDetail) => void
}

function averageLabel(value: number | null) {
  if (value == null) return '/ 평균—'
  const text = Number.isInteger(value) ? String(value) : value.toFixed(1)
  return `/ 평균${text}`
}

export function DynamicColumnHeader({
  item,
  students,
  onChange,
  canRemove,
  onRemoveColumn,
  onTogglePartial,
  allComplete = false,
  onToggleAllComplete,
}: DynamicColumnHeaderProps) {
  const isScore = isScoreItem(item)
  const isComplete = isCompleteItem(item)
  const isValueNote = isValueNoteItem(item)
  const showNote = isComplete || isScore || isValueNote
  const showPartial = canMarkLessonItemPartial(item) && onTogglePartial != null
  const isPartial = item.is_partial === true
  const columnNote = isComplete
    ? getCompleteColumnNote(students, item)
    : isScore
      ? getScoreColumnNote(students, item)
      : isValueNote
        ? getValueColumnNote(students, item)
        : ''

  const menuItems = [
    ...(showPartial && onTogglePartial
      ? [
          {
            id: 'partial',
            label: '일부 입력',
            checked: isPartial,
            onSelect: () => onTogglePartial(item, !isPartial),
          },
        ]
      : []),
    ...(canRemove
      ? [
          {
            id: 'remove',
            label: '삭제',
            tone: 'danger' as const,
            onSelect: () => onRemoveColumn?.(item),
          },
        ]
      : []),
  ]

  return (
    <th
      className={showNote ? `${dynamicColThStyle} ${dynamicColThTopStyle}` : dynamicColThStyle}
      data-tour={
        item.item_type === 'SCORE'
          ? 'lesson-col-score'
          : item.item_type === 'TEXT'
            ? 'lesson-col-text'
            : item.item_type === 'SELECT'
              ? 'lesson-col-select'
              : item.item_type === 'COMPLETE'
                ? 'lesson-col-complete'
                : undefined
      }
    >
      <div className={columnHeaderStyle}>
        <div className={isScore ? scoreHeaderTopStyle : columnHeaderTopStyle}>
          <span className={isScore ? scoreHeaderNameStyle : colHeaderNameStyle}>{item.name}</span>
          <div className={columnHeaderActionsStyle}>
            {isScore ? (
              <span className={scoreMetricGroupStyle}>
                <input
                  className={scoreMaxInputStyle}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  value={getScoreColumnMax(students, item)}
                  onChange={(ev) =>
                    onChange(applyScoreMaxToAllStudents(students, item, ev.target.value))
                  }
                  placeholder="100"
                  aria-label="이 항목 만점"
                />
                <span className={scoreMetricStyle}>점 만점</span>
                <span className={scoreMetricStyle}>
                  {averageLabel(getScoreColumnAverage(students, item))}
                </span>
              </span>
            ) : null}
            {isComplete && onToggleAllComplete ? (
              <button
                type="button"
                className={miniActionRecipe({ on: allComplete })}
                aria-pressed={allComplete}
                onClick={() => onToggleAllComplete(item)}
              >
                전체 완료
              </button>
            ) : null}
            <MoreMenu label={`${item.name} 더보기`} items={menuItems} />
          </div>
        </div>
        {showNote ? (
          <input
            className={columnCommentInputStyle}
            type="text"
            autoComplete="off"
            value={columnNote}
            onChange={(ev) =>
              onChange(
                isComplete
                  ? applyCompleteNoteToAllStudents(students, item, ev.target.value)
                  : isScore
                    ? applyScoreNoteToAllStudents(students, item, ev.target.value)
                    : applyValueNoteToAllStudents(students, item, ev.target.value),
              )
            }
            onKeyDown={(ev) => ev.stopPropagation()}
            placeholder="코멘트 입력"
            aria-label={`${item.name} 코멘트`}
          />
        ) : null}
      </div>
    </th>
  )
}
