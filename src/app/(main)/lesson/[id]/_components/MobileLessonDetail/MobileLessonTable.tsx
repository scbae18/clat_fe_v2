'use client'

import { useEffect, useRef, useState } from 'react'
import { useRequestLeave } from '@/components/common/UnsavedChangesGuard'
import { MobileActions, MobileButton, MobileDialog, MobileIcon, MobileSheet } from '@/components/mobile/MobileUi'
import {
  MobileBadge,
  MobileChip,
  MobileGrowText,
  MobileIconButton,
  MobileMenuSheet,
  MobileSearch,
  MobileTextButton,
  type MobileMenuItem,
} from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import {
  isCoreAttendanceLabel,
  MAX_ATTENDANCE_EXTRA_LABEL_LENGTH,
  MAX_ATTENDANCE_EXTRA_OPTIONS,
} from '@/lib/attendanceLabels'
import { joinColumnNote, splitColumnNote } from '@/lib/columnNote'
import { lessonItemRef, matchesLessonItem, type ItemSource } from '@/lib/lessonItemRef'
import { canMarkLessonItemPartial } from '@/lib/lessonProgress'
import { joinScoreStorage, scoreNoteDraft, splitScoreStorage } from '@/lib/lessonScore'
import type { CreateLessonAdhocItemBody, LessonItemDetail } from '@/services/lesson'
import type { Attendance, LessonStudent } from '@/types/lessonStudent'
import {
  applyCompleteNoteToAllStudents,
  applyScoreMaxToAllStudents,
  applyScoreNoteToAllStudents,
  applyValueNoteToAllStudents,
  formatScoreColumnMetric,
  getCompleteColumnNote,
  getScoreColumnAverage,
  getScoreColumnMax,
  getScoreColumnNote,
  getValueColumnNote,
  isCompleteItem,
  isScoreItem,
  isValueNoteItem,
} from '../LessonTableSection/lessonTableUtils'
import { MobileAddItemSheet, MobileAddStudentsSheet } from './MobileLessonSheets'
import * as styles from './MobileLessonDetail.css'

type ExtraOption = { id: number; label: string }

const ATTENDANCE = 'attendance'
const CORE = [
  { label: '출석', tone: 'success' },
  { label: '지각', tone: 'warning' },
  { label: '결석', tone: 'error' },
] as const
const TOUR_ANCHORS: Record<string, string> = {
  SCORE: 'lesson-col-score',
  TEXT: 'lesson-col-text',
  SELECT: 'lesson-col-select',
  COMPLETE: 'lesson-col-complete',
}

function columnNote(students: LessonStudent[], item: LessonItemDetail) {
  if (isCompleteItem(item)) return { value: getCompleteColumnNote(students, item), apply: applyCompleteNoteToAllStudents }
  if (isScoreItem(item)) return { value: getScoreColumnNote(students, item), apply: applyScoreNoteToAllStudents }
  if (isValueNoteItem(item)) return { value: getValueColumnNote(students, item), apply: applyValueNoteToAllStudents }
  return null
}

interface Props {
  students: LessonStudent[]
  visible: LessonStudent[]
  items: LessonItemDetail[]
  extras: ExtraOption[]
  query: string
  onQuery: (value: string) => void
  onChange: (students: LessonStudent[]) => void
  onAttendance: (studentId: number, value: Attendance) => void
  onItem: (studentId: number, item: LessonItemDetail, value: string, completed?: boolean | null) => void
  onCellBlur?: (studentId: number, source: ItemSource, itemId: number) => void
  allAttend: boolean
  onAllAttend: () => void
  isAllComplete: (item: LessonItemDetail) => boolean
  onAllComplete: (item: LessonItemDetail) => void
  onAddItem?: (body: CreateLessonAdhocItemBody) => void | Promise<unknown>
  onRemoveColumn?: (item: LessonItemDetail) => void
  onTogglePartial?: (item: LessonItemDetail, isPartial: boolean) => void
  onAddStudents?: (ids: number[], picked?: Array<{ id: number; phone?: string }>) => void | Promise<void>
  onRemoveStudent?: (studentId: number) => void | Promise<void>
  onAddExtra?: (label: string) => void
  onRemoveExtra?: (id: number, label: string) => void
  /** 템플릿 미리보기. 예시 학생이라 검색과 학생 메뉴를 뺀다. */
  preview?: boolean
}

export default function MobileLessonTable(props: Props) {
  const { students, visible, items, extras, onChange, onItem } = props
  const tour = useTutorial()
  const requestLeave = useRequestLeave()
  const tabsRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(ATTENDANCE)
  const [addingItem, setAddingItem] = useState(false)
  const [addingStudents, setAddingStudents] = useState(false)
  const [columnMenu, setColumnMenu] = useState(false)
  const [menuStudent, setMenuStudent] = useState<LessonStudent | null>(null)
  const [removeStudent, setRemoveStudent] = useState<LessonStudent | null>(null)
  const [extraDraft, setExtraDraft] = useState<string | null>(null)
  const [removeExtra, setRemoveExtra] = useState<ExtraOption | null>(null)

  const item = items.find((row) => lessonItemRef(row) === active) ?? null
  const current = item ? active : ATTENDANCE
  const tourAnchor = tour.status === 'in_progress' && !tour.hidden ? tour.anchor : null
  const tourTarget =
    tourAnchor === 'lesson-col-attendance' || tourAnchor === 'lesson-table'
      ? ATTENDANCE
      : (() => {
          const match = tourAnchor ? items.find((row) => TOUR_ANCHORS[row.item_type] === tourAnchor) : undefined
          return match ? lessonItemRef(match) : null
        })()

  useEffect(() => {
    if (tourTarget) setActive(tourTarget)
  }, [tourTarget])

  useEffect(() => {
    const strip = tabsRef.current
    const tab = strip?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!strip || !tab) return
    const offset = tab.getBoundingClientRect().left - strip.getBoundingClientRect().left
    if (offset < 0) strip.scrollLeft += offset
    else if (offset + tab.offsetWidth > strip.clientWidth) strip.scrollLeft += offset + tab.offsetWidth - strip.clientWidth
  }, [current])

  const note = item ? columnNote(students, item) : null
  const score = item != null && isScoreItem(item)
  const complete = item != null && isCompleteItem(item)
  const colMax = item && score ? getScoreColumnMax(students, item) : ''
  const canAddExtra = Boolean(props.onAddExtra) && extras.length < MAX_ATTENDANCE_EXTRA_OPTIONS
  const extraLabels = extras.map((row) => row.label).filter((label) => label && !isCoreAttendanceLabel(label))

  const columnItems: MobileMenuItem[] = item
    ? [
        ...(canMarkLessonItemPartial(item) && props.onTogglePartial
          ? [
              {
                label: item.is_partial ? '일부 입력 해제' : '일부 입력',
                onSelect: () => props.onTogglePartial?.(item, !item.is_partial),
              },
            ]
          : []),
        ...(props.onRemoveColumn
          ? [{ label: '삭제', danger: true, onSelect: () => props.onRemoveColumn?.(item) }]
          : []),
      ]
    : canAddExtra
      ? [{ label: '출결 선택지 추가', onSelect: () => setExtraDraft('') }]
      : []

  const submitExtra = () => {
    const label = extraDraft?.trim()
    if (!label) return
    props.onAddExtra?.(label)
    setExtraDraft(null)
  }

  const renderCell = (student: LessonStudent) => {
    if (!item) {
      const value = student.attendance
      const shown = value && !isCoreAttendanceLabel(value) && !extraLabels.includes(value) ? [...extraLabels, value] : extraLabels
      const toggle = (label: string) => props.onAttendance(student.id, value === label ? null : label)
      return (
        <div className={styles.rowChips}>
          {CORE.map(({ label, tone }) => (
            <MobileChip
              key={label}
              tone={tone}
              on={value === label}
              data-tour={label === '출석' && tour.step === 5 && tour.studentId === student.id ? 'lesson-attend' : undefined}
              onClick={() => toggle(label)}
            >
              {label}
            </MobileChip>
          ))}
          {shown.map((label) => (
            <MobileChip key={label} on={value === label} onClick={() => toggle(label)}>
              {label}
            </MobileChip>
          ))}
        </div>
      )
    }
    const cell = student.items.find((row) => matchesLessonItem(row, item))
    const value = cell?.value ?? ''
    const change = (next: string) => onItem(student.id, item, next)
    const blur = () => props.onCellBlur?.(student.id, item.source ?? 'template', item.id)
    if (item.item_type === 'SELECT') {
      const parsed = splitColumnNote(value)
      return (
        <div className={styles.rowChips}>
          {(item.options ?? []).map((option) => (
            <MobileChip
              key={option.id}
              on={parsed.value === option.label}
              onClick={() => change(joinColumnNote(parsed.value === option.label ? '' : option.label, parsed.note))}
            >
              {option.label}
            </MobileChip>
          ))}
        </div>
      )
    }
    if (complete) {
      const done = cell?.is_completed ?? null
      return (
        <div className={styles.rowChips}>
          <MobileChip tone="success" on={done === true} onClick={() => onItem(student.id, item, value, done === true ? null : true)}>
            완료
          </MobileChip>
          <MobileChip tone="error" on={done === false} onClick={() => onItem(student.id, item, value, done === false ? null : false)}>
            미완료
          </MobileChip>
        </div>
      )
    }
    if (score) {
      return (
        <label className={styles.scoreCell}>
          <input
            className={styles.scoreInput}
            inputMode="decimal"
            autoComplete="off"
            value={splitScoreStorage(value).earned}
            placeholder="—"
            aria-label={`${student.name} 점수`}
            onChange={(event) => change(joinScoreStorage(event.target.value, colMax, scoreNoteDraft(value)))}
            onBlur={blur}
          />
          {colMax ? `/ ${colMax}` : '점'}
        </label>
      )
    }
    const parsed = splitColumnNote(value)
    return (
      <MobileGrowText
        className={styles.textCell}
        value={parsed.value}
        placeholder="내용을 입력해 주세요"
        aria-label={`${student.name} ${item.name}`}
        onChange={(event) => change(joinColumnNote(event.target.value, parsed.note))}
        onBlur={blur}
      />
    )
  }

  const stack = item != null && !score && !complete && item.item_type !== 'SELECT'
  const panelAnchor = item ? TOUR_ANCHORS[item.item_type] : 'lesson-col-attendance'

  return (
    <section className={styles.section} data-tight="true">
      <div className={styles.head}>
        <div className={styles.headCopy}>
          <h2 className={styles.heading}>개별 내용</h2>
          <p className={styles.hint}>미입력시 알림톡 내용에서 공란으로 표시돼요.</p>
        </div>
        {props.onAddStudents ? (
          <MobileTextButton icon="plus-16" onClick={() => setAddingStudents(true)}>
            학생 추가
          </MobileTextButton>
        ) : null}
      </div>
      {props.preview ? null : <MobileSearch value={props.query} onChange={props.onQuery} placeholder="학생 이름 검색" />}
      <div className={styles.section} data-tight="true" data-tour="lesson-table">
        <div className={styles.tabBar}>
          <div ref={tabsRef} className={styles.tabs} role="tablist" aria-label="개별 항목">
            {[{ key: ATTENDANCE, name: '출석' }, ...items.map((row) => ({ key: lessonItemRef(row), name: row.name }))].map(
              (tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={current === tab.key}
                  className={styles.tab}
                  onClick={() => setActive(tab.key)}
                >
                  {tab.name}
                </button>
              ),
            )}
          </div>
          {props.onAddItem ? (
            <button type="button" className={styles.tabAdd} aria-label="개별 항목 추가" onClick={() => setAddingItem(true)}>
              <MobileIcon name="plus-24" size={24} />
            </button>
          ) : null}
        </div>

        <div className={styles.panel} role="tabpanel" data-tour={panelAnchor}>
          <div className={styles.panelHead}>
            {item && note ? (
              <input
                className={styles.comment}
                autoComplete="off"
                value={note.value}
                placeholder="코멘트 입력"
                aria-label={`${item.name} 코멘트`}
                onChange={(event) => onChange(note.apply(students, item, event.target.value))}
              />
            ) : (
              <span className={styles.spacer} />
            )}
            {item && score ? (
              <label className={styles.scoreMax}>
                <input
                  className={styles.maxInput}
                  inputMode="decimal"
                  autoComplete="off"
                  value={colMax}
                  placeholder="100"
                  aria-label="이 항목 만점"
                  onChange={(event) => onChange(applyScoreMaxToAllStudents(students, item, event.target.value))}
                />
                점 만점
              </label>
            ) : null}
            {item?.is_partial ? <MobileBadge>일부 입력</MobileBadge> : null}
            {!item ? (
              <MobileTextButton aria-pressed={props.allAttend} muted={props.allAttend} onClick={props.onAllAttend}>
                {props.allAttend ? '전체 해제' : '전체 출석'}
              </MobileTextButton>
            ) : null}
            {item && complete ? (
              <MobileTextButton
                aria-pressed={props.isAllComplete(item)}
                muted={props.isAllComplete(item)}
                onClick={() => props.onAllComplete(item)}
              >
                {props.isAllComplete(item) ? '전체 해제' : '전체 완료'}
              </MobileTextButton>
            ) : null}
            {columnItems.length > 0 ? (
              <MobileIconButton icon="more" label={`${item?.name ?? '출석'} 더보기`} onClick={() => setColumnMenu(true)} />
            ) : null}
          </div>
          {item && score ? (
            <p className={styles.scoreRow}>평균 {formatScoreColumnMetric(getScoreColumnAverage(students, item))}</p>
          ) : null}
          {!item && extras.length > 0 && props.onRemoveExtra ? (
            <div className={kit.chips}>
              {extras.map((extra) => (
                <button
                  key={extra.id}
                  type="button"
                  className={styles.extraTag}
                  aria-label={`${extra.label} 삭제`}
                  onClick={() => setRemoveExtra(extra)}
                >
                  {extra.label}
                  <MobileIcon name="close" size={14} />
                </button>
              ))}
            </div>
          ) : null}
          {visible.length === 0 ? (
            <p className={kit.empty} role="status">
              {students.length === 0 ? '이 수업에 학생이 없어요.' : '검색 결과가 없어요.'}
            </p>
          ) : (
            <ul className={styles.rows}>
              {visible.map((student) => (
                <li key={student.id} className={styles.studentRow} data-stack={stack} data-locked={Boolean(student.locked)}>
                  {props.preview ? (
                    <span className={`${styles.studentName} ${styles.studentStatic}`}>{student.name}</span>
                  ) : (
                    <button
                      type="button"
                      className={styles.studentName}
                      aria-haspopup="dialog"
                      aria-label={`${student.name} 메뉴`}
                      onClick={() => setMenuStudent(student)}
                    >
                      {student.name}
                    </button>
                  )}
                  {renderCell(student)}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <MobileMenuSheet
        open={columnMenu}
        title={item?.name ?? '출석'}
        items={columnItems}
        onClose={() => setColumnMenu(false)}
      />
      <MobileMenuSheet
        open={menuStudent != null}
        title={menuStudent?.name ?? ''}
        onClose={() => setMenuStudent(null)}
        items={
          menuStudent
            ? [
                { label: '학생 대시보드 보기', onSelect: () => requestLeave(`/students/${menuStudent.id}`) },
                ...(props.onRemoveStudent
                  ? [{ label: '이 수업에서 빼기', danger: true, onSelect: () => setRemoveStudent(menuStudent) }]
                  : []),
              ]
            : []
        }
      />
      <MobileDialog
        open={removeStudent != null}
        centered
        tone="danger"
        title={`'${removeStudent?.name ?? ''}' 학생을 이 수업에서 뺄까요?`}
        description="반 소속과 학생 정보는 그대로예요."
        confirmLabel="빼기"
        onClose={() => setRemoveStudent(null)}
        onConfirm={() => {
          if (removeStudent) void props.onRemoveStudent?.(removeStudent.id)
          setRemoveStudent(null)
        }}
      />
      <MobileDialog
        open={removeExtra != null}
        centered
        tone="danger"
        title="이 선택지를 삭제할까요?"
        description={`'${removeExtra?.label ?? ''}'을 쓰는 학생 출결은 비워집니다.`}
        confirmLabel="삭제"
        onClose={() => setRemoveExtra(null)}
        onConfirm={() => {
          if (removeExtra) props.onRemoveExtra?.(removeExtra.id, removeExtra.label)
          setRemoveExtra(null)
        }}
      />
      <MobileSheet
        open={extraDraft != null}
        onClose={() => setExtraDraft(null)}
        label="출결 선택지 추가"
        footer={
          <MobileActions>
            <MobileButton tone="gray" onClick={() => setExtraDraft(null)}>
              취소
            </MobileButton>
            <MobileButton disabled={!extraDraft?.trim()} onClick={submitExtra}>
              확인
            </MobileButton>
          </MobileActions>
        }
      >
        <label className={kit.field}>
          <span className={kit.fieldLabel}>출결 선택지 이름</span>
          <input
            className={kit.input}
            value={extraDraft ?? ''}
            maxLength={MAX_ATTENDANCE_EXTRA_LABEL_LENGTH}
            placeholder="예) 조퇴"
            onChange={(event) => setExtraDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing) submitExtra()
            }}
          />
        </label>
      </MobileSheet>
      {addingItem && props.onAddItem ? (
        <MobileAddItemSheet
          onClose={() => setAddingItem(false)}
          onAdd={async (body) => {
            const id = await props.onAddItem?.(body)
            if (typeof id === 'number') setActive(lessonItemRef({ id, source: 'adhoc' }))
          }}
        />
      ) : null}
      {props.onAddStudents ? (
        <MobileAddStudentsSheet
          open={addingStudents}
          currentIds={students.map((student) => student.id)}
          onClose={() => setAddingStudents(false)}
          onConfirm={(ids, picked) => void props.onAddStudents?.(ids, picked)}
        />
      ) : null}
    </section>
  )
}
