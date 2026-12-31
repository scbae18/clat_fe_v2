'use client'

import Link from 'next/link'
import { useRequestLeave } from '@/components/common/UnsavedChangesGuard'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import UsersIcon from '@/assets/icons/icon-users.svg'
import StudentNameSearchBar, {
  emptyStateIconStyle,
  emptyStateStyle,
} from '@/components/common/StudentNameSearchBar'
import type { LessonStudent, Attendance, CompletionStatus } from '@/types/lessonStudent'
import type { LessonItemDetail, CreateLessonAdhocItemBody } from '@/services/lesson'
import AddItemForm from '@/app/(main)/template/_components/AddItemForm/AddItemForm'
import Modal from '@/components/common/Modal'
import ConfirmModal from '@/components/common/ConfirmModal'
import EnrollStudentsModal from '@/components/student/EnrollStudentsModal/EnrollStudentsModal'
import useDisclosure from '@/hooks/useDisclosure'
import { hangulIncludes } from '@/lib/hangulSearch'
import { lessonItemRef, matchesLessonItem } from '@/lib/lessonItemRef'
import type { ItemSource } from '@/lib/lessonItemRef'
import { isLessonStudentInputComplete } from '@/lib/lessonProgress'
import { splitColumnNote } from '@/lib/columnNote'
import { isScoreUnanswered } from '@/lib/lessonScore'
import {
  attendanceCellStyle,
  tableStyle,
  tableWrapStyle,
  tdStyle,
  thCompactStyle,
  studentHeaderStyle,
  studentHeaderLabelStyle,
  tdCompactStyle,
  nameCellStyle,
  nameCellRowStyle,
  rowMoreButtonStyle,
  studentRowStyle,
  lockedStudentRowStyle,
  nameStickyCellStyle,
  addColumnCellStyle,
  addColumnButtonStyle,
  completeRowTdStyle,
} from './LessonTable.css'
import {
  AttendanceCell,
  CompletionCell,
  SelectCell,
  ScoreEarnedCell,
  TextInputCell,
} from './LessonTableCells'
import { DynamicColumnHeader } from './DynamicColumnHeader'
import { AttendanceColumnHeader } from './AttendanceColumnHeader'
import { MoreMenu } from './MoreMenu'
import MobileLessonTable from '../MobileLessonDetail/MobileLessonTable'
import {
  reportTutorialAction,
  subscribeTutorialLessonSave,
  tutorialLessonInputSaved,
} from '@/features/tutorial/tutorialEvents'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import {
  getScoreColumnMax,
  getTdClassName,
  isScoreItem,
  mapFormToAdhocBody,
} from './lessonTableUtils'

interface LessonTableSectionProps {
  students: LessonStudent[]
  templateItems: LessonItemDetail[]
  extraAttendanceOptions?: Array<{ id: number; label: string }>
  onChange: (students: LessonStudent[]) => void
  onCellBlur?: (studentId: number, source: ItemSource, itemId: number) => void
  onAddItem?: (body: CreateLessonAdhocItemBody) => void | Promise<unknown>
  onRemoveColumn?: (item: LessonItemDetail) => void
  onTogglePartial?: (item: LessonItemDetail, isPartial: boolean) => void
  onAddStudents?: (
    studentIds: number[],
    students?: Array<{ id: number; phone?: string }>,
  ) => void | Promise<void>
  onRemoveStudent?: (studentId: number) => void | Promise<void>
  onAddAttendanceOption?: (label: string) => void
  onRemoveAttendanceOption?: (optionId: number, label: string) => void
  mobile?: boolean
  preview?: boolean
}

export default function LessonTable({
  students,
  templateItems,
  extraAttendanceOptions = [],
  onChange,
  onCellBlur,
  onAddItem,
  onRemoveColumn,
  onTogglePartial,
  onAddStudents,
  onRemoveStudent,
  onAddAttendanceOption,
  onRemoveAttendanceOption,
  mobile = false,
  preview = false,
}: LessonTableSectionProps) {
  const tour = useTutorial()
  const tableRef = useRef<HTMLTableElement>(null)
  const [nameColWidth, setNameColWidth] = useState(96)
  const [searchQuery, setSearchQuery] = useState('')
  const [focusedStudentId, setFocusedStudentId] = useState<number | null>(null)
  const [isAddFormOpen, setIsAddFormOpen] = useState(false)
  const addStudentsModal = useDisclosure()
  const requestLeave = useRequestLeave()
  const [removeTarget, setRemoveTarget] = useState<LessonStudent | null>(null)

  const dynamicItems = useMemo(
    () => templateItems.filter((i) => !i.is_common && i.item_type !== 'ATTENDANCE'),
    [templateItems],
  )

  const tableMinWidth = Math.max(
    720,
    nameColWidth + 176 + dynamicItems.length * 176 + (onAddItem ? 40 : 0),
  )

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return students
    return students.filter((s) => hangulIncludes(s.name, query))
  }, [students, searchQuery])

  useLayoutEffect(() => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.font = '500 14px Pretendard, sans-serif'
    const labels = ['학생', ...filteredStudents.map((student) => student.name)]
    const textWidth = labels.reduce((max, label) => Math.max(max, ctx.measureText(label).width), 0)
    const next = Math.ceil(textWidth) + 16 + 12 + 28
    setNameColWidth((prev) => (prev === next ? prev : next))
  }, [filteredStudents])

  const partialItemRefs = useMemo(() => {
    const refs = new Set<string>()
    for (const item of templateItems) {
      if (item.is_partial) refs.add(lessonItemRef(item))
    }
    return refs
  }, [templateItems])

  const handleRowFocus = (studentId: number) => {
    setFocusedStudentId(studentId)
  }

  const handleTableBlur = (e: React.FocusEvent<HTMLTableElement>) => {
    if (tableRef.current?.contains(e.relatedTarget as Node)) return
    setFocusedStudentId(null)
  }

  const tutorialRowsReady = (nextStudents: LessonStudent[]) => {
    if (tour.studentId == null) return false
    if (!nextStudents.some((row) => row.id === tour.studentId)) return false
    return nextStudents.every((row) => {
      if (!row.attendance) return false
      return dynamicItems.every((item) => {
        if (item.is_partial) return true
        const cell = row.items.find((entry) => matchesLessonItem(entry, item))
        if (!cell) return false
        if (item.item_type === 'COMPLETE') return cell.is_completed != null
        if (item.item_type === 'SCORE' || item.item_type === 'NUMBER') return !isScoreUnanswered(cell.value)
        if (item.item_type === 'TEXT' || item.item_type === 'SELECT') {
          return splitColumnNote(cell.value).value.trim() !== ''
        }
        return cell.value.trim() !== ''
      })
    })
  }

  const reportedLessonInput = useRef(false)
  const [lessonSaveTick, setLessonSaveTick] = useState(0)
  useEffect(() => subscribeTutorialLessonSave(() => setLessonSaveTick((tick) => tick + 1)), [])
  useEffect(() => {
    if (tour.step !== 5) reportedLessonInput.current = false
  }, [tour.step])
  useEffect(() => {
    if (reportedLessonInput.current) return
    if (tour.status !== 'in_progress' || tour.step !== 5 || tour.anchor !== 'lesson-table') return
    if (tour.studentId == null || !tutorialLessonInputSaved()) return
    if (!tutorialRowsReady(students)) return
    reportedLessonInput.current = true
    reportTutorialAction('lesson-input', { studentId: tour.studentId })
  }, [lessonSaveTick, students, tour.anchor, tour.status, tour.step, tour.studentId])

  const updateAttendance = (studentId: number, value: Attendance) => {
    const next = students.map((s) => (s.id === studentId ? { ...s, attendance: value } : s))
    onChange(next)
  }

  const updateItem = (
    studentId: number,
    item: LessonItemDetail,
    value: string,
    is_completed?: boolean | null,
  ) => {
    const next = students.map((s) => {
      if (s.id !== studentId) return s
      const items = s.items.map((row) =>
        matchesLessonItem(row, item)
          ? {
              ...row,
              value,
              is_completed: is_completed === undefined ? row.is_completed : is_completed,
            }
          : row,
      )
      return { ...s, items }
    })
    onChange(next)
  }

  const allAttend =
    filteredStudents.length > 0 && filteredStudents.every((s) => s.attendance === '출석')
  const handleAllAttend = (checked: boolean) => {
    const visibleIds = new Set(filteredStudents.map((s) => s.id))
    const next = students.map((s) =>
      visibleIds.has(s.id) ? { ...s, attendance: checked ? '출석' : null } : s,
    )
    onChange(next)
  }

  const isColumnComplete = (item: LessonItemDetail) =>
    filteredStudents.length > 0 &&
    filteredStudents.every(
      (student) =>
        student.items.find((row) => matchesLessonItem(row, item))?.is_completed === true,
    )

  const handleToggleAllComplete = (item: LessonItemDetail) => {
    const visibleIds = new Set(filteredStudents.map((student) => student.id))
    const clear = isColumnComplete(item)
    const next = students.map((student) => {
      if (!visibleIds.has(student.id)) return student
      const hasItem = student.items.some((row) => matchesLessonItem(row, item))
      const items = hasItem
        ? student.items.map((row) =>
            matchesLessonItem(row, item)
              ? { ...row, is_completed: clear ? null : true }
              : row,
          )
        : [
            ...student.items,
            {
              item_id: item.id,
              source: item.source ?? 'template',
              value: '',
              is_completed: clear ? null : true,
            },
          ]
      return { ...student, items }
    })
    onChange(next)
  }

  if (mobile) {
    return (
      <MobileLessonTable
        preview={preview}
        students={students}
        visible={filteredStudents}
        items={dynamicItems}
        extras={extraAttendanceOptions}
        query={searchQuery}
        onQuery={setSearchQuery}
        onChange={onChange}
        onAttendance={updateAttendance}
        onItem={updateItem}
        onCellBlur={onCellBlur}
        allAttend={allAttend}
        onAllAttend={() => handleAllAttend(!allAttend)}
        isAllComplete={isColumnComplete}
        onAllComplete={handleToggleAllComplete}
        onAddItem={onAddItem}
        onRemoveColumn={onRemoveColumn}
        onTogglePartial={onTogglePartial}
        onAddStudents={onAddStudents}
        onRemoveStudent={onRemoveStudent}
        onAddExtra={onAddAttendanceOption}
        onRemoveExtra={onRemoveAttendanceOption}
      />
    )
  }

  return (
    <div>
      <StudentNameSearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        totalCount={students.length}
        filteredCount={filteredStudents.length}
        onAddStudent={onAddStudents ? addStudentsModal.open : undefined}
        addButtonSize="itemAdd"
      />

      {filteredStudents.length === 0 ? (
        <div className={emptyStateStyle} role="status">
          <UsersIcon width={24} height={24} className={emptyStateIconStyle} aria-hidden />
          <span>검색 결과가 없어요.</span>
        </div>
      ) : (
        <div className={tableWrapStyle}>
          <table
            ref={tableRef}
            className={tableStyle}
            style={{ minWidth: tableMinWidth }}
            onBlur={handleTableBlur}
            data-tour="lesson-table"
          >
            <colgroup>
              <col style={{ width: nameColWidth }} />
              <col />
              {dynamicItems.map((item) => (
                <col key={lessonItemRef(item)} />
              ))}
              {onAddItem ? <col style={{ width: 40 }} /> : null}
            </colgroup>
            <thead>
              <tr>
                <th className={`${thCompactStyle} ${studentHeaderStyle} ${nameStickyCellStyle}`}>
                  <span className={studentHeaderLabelStyle}>학생</span>
                </th>
                <AttendanceColumnHeader
                  extraOptions={extraAttendanceOptions}
                  allAttend={allAttend}
                  onToggleAllAttend={() => handleAllAttend(!allAttend)}
                  onAddOption={onAddAttendanceOption}
                  onRemoveOption={onRemoveAttendanceOption}
                />
                {dynamicItems.map((item) => (
                    <DynamicColumnHeader
                      key={lessonItemRef(item)}
                      item={item}
                      students={students}
                      onChange={onChange}
                      canRemove={onRemoveColumn != null}
                      onRemoveColumn={onRemoveColumn}
                      onTogglePartial={onTogglePartial}
                      allComplete={item.item_type === 'COMPLETE' && isColumnComplete(item)}
                      onToggleAllComplete={
                        item.item_type === 'COMPLETE' ? handleToggleAllComplete : undefined
                      }
                    />
                ))}
                {onAddItem ? (
                  <th className={addColumnCellStyle}>
                    <button
                      type="button"
                      className={addColumnButtonStyle}
                      aria-label="개별 항목 추가"
                      onClick={() => setIsAddFormOpen(true)}
                    >
                      +
                    </button>
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                const isComplete = isLessonStudentInputComplete(
                  student,
                  partialItemRefs,
                  templateItems,
                )
                return (
                <tr key={student.id} className={student.locked ? `${studentRowStyle} ${lockedStudentRowStyle}` : studentRowStyle}>
                  <td className={`${getTdClassName(tdCompactStyle, student.id, focusedStudentId, isComplete)} ${nameStickyCellStyle}`}>
                    <div className={nameCellRowStyle}>
                      <Link href={`/students/${student.id}`} className={nameCellStyle}>
                        {student.name}
                      </Link>
                      {onRemoveStudent ? (
                        <MoreMenu
                          label={`${student.name} 메뉴`}
                          buttonClassName={rowMoreButtonStyle}
                          items={[
                            {
                              id: 'dashboard',
                              label: '학생 대시보드 보기',
                              onSelect: () => requestLeave(`/students/${student.id}`),
                            },
                            {
                              id: 'remove',
                              label: '이 수업에서 빼기',
                              tone: 'danger',
                              onSelect: () => setRemoveTarget(student),
                            },
                          ]}
                        />
                      ) : null}
                    </div>
                  </td>
                  <td
                    className={`${getTdClassName(tdStyle, student.id, focusedStudentId, isComplete)} ${attendanceCellStyle}`}
                    onMouseDown={() => handleRowFocus(student.id)}
                    onFocusCapture={() => handleRowFocus(student.id)}
                  >
                    <AttendanceCell
                      value={student.attendance}
                      extraLabels={extraAttendanceOptions.map((opt) => opt.label)}
                      onChange={(v) => updateAttendance(student.id, v)}
                      tourAnchor={
                        tour.step === 5 && tour.studentId === student.id ? 'lesson-attend' : undefined
                      }
                    />
                  </td>
                  {dynamicItems.map((item) => {
                    const studentItem = student.items.find((i) => matchesLessonItem(i, item))
                    const tdClass = getTdClassName(
                      tdStyle,
                      student.id,
                      focusedStudentId,
                      isComplete,
                    )
                    const focusHandlers = {
                      onMouseDown: () => handleRowFocus(student.id),
                      onFocusCapture: () => handleRowFocus(student.id),
                    }
                    const handleCellBlur = () =>
                      onCellBlur?.(student.id, item.source ?? 'template', item.id)
                    if (item.item_type === 'SELECT') {
                      return (
                        <td key={lessonItemRef(item)} className={tdClass} {...focusHandlers}>
                          <SelectCell
                            options={item.options ?? []}
                            value={studentItem?.value ?? ''}
                            onChange={(v) => updateItem(student.id, item, v)}
                          />
                        </td>
                      )
                    }

                    if (item.item_type === 'COMPLETE') {
                      const status: CompletionStatus =
                        studentItem?.is_completed === true
                          ? '완료'
                          : studentItem?.is_completed === false
                            ? '미완료'
                            : null
                      return (
                        <td key={lessonItemRef(item)} className={tdClass} {...focusHandlers}>
                          <CompletionCell
                            value={status}
                            onChange={(v) =>
                              updateItem(
                                student.id,
                                item,
                                studentItem?.value ?? '',
                                v === '완료' ? true : v === '미완료' ? false : null,
                              )
                            }
                          />
                        </td>
                      )
                    }

                    if (isScoreItem(item)) {
                      const colMax = getScoreColumnMax(students, item)
                      return (
                        <td key={lessonItemRef(item)} className={tdClass} {...focusHandlers}>
                          <ScoreEarnedCell
                            value={studentItem?.value ?? ''}
                            columnMax={colMax}
                            onChange={(v) => updateItem(student.id, item, v)}
                            onBlur={handleCellBlur}
                          />
                        </td>
                      )
                    }

                    return (
                      <td key={lessonItemRef(item)} className={tdClass} {...focusHandlers}>
                        <TextInputCell
                          value={studentItem?.value ?? ''}
                          onChange={(v) => updateItem(student.id, item, v)}
                          onBlur={handleCellBlur}
                        />
                      </td>
                    )
                  })}
                  {onAddItem ? (
                    <td
                      className={
                        isComplete ? `${addColumnCellStyle} ${completeRowTdStyle}` : addColumnCellStyle
                      }
                    />
                  ) : null}
                </tr>
              )
              })}
            </tbody>
          </table>
        </div>
      )}

      {onAddItem ? (
        <Modal isOpen={isAddFormOpen} onClose={() => setIsAddFormOpen(false)} size="form">
          <AddItemForm
            appearance="modal"
            onAdd={(label, type, choices) => {
              void Promise.resolve(onAddItem(mapFormToAdhocBody(label, type, choices)))
                .then(() => {
                  setIsAddFormOpen(false)
                })
                .catch(() => {
                  /* addAdhocItem shows error toast */
                })
            }}
            onCancel={() => setIsAddFormOpen(false)}
          />
        </Modal>
      ) : null}

      <ConfirmModal
        isOpen={removeTarget != null}
        onClose={() => setRemoveTarget(null)}
        onConfirm={() => {
          if (!removeTarget || !onRemoveStudent) return
          const studentId = removeTarget.id
          setRemoveTarget(null)
          void onRemoveStudent(studentId)
        }}
        title={removeTarget ? `'${removeTarget.name}' 학생을 이 수업에서 뺄까요?` : ''}
        descriptions={['반 소속과 학생 정보는 그대로예요.']}
        confirmLabel="빼기"
        confirmVariant="danger"
        buttonSize="form"
      />

      {onAddStudents ? (
        <EnrollStudentsModal
          isOpen={addStudentsModal.isOpen}
          onClose={addStudentsModal.close}
          currentStudentIds={students.map((s) => s.id)}
          disableExisting
          description="이 수업 명단에만 추가돼요. 반 명단은 바뀌지 않아요."
          onConfirm={(ids, picked) => {
            void onAddStudents(ids, picked)
          }}
        />
      ) : null}
    </div>
  )
}
