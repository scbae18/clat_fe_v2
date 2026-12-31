'use client'

import { use, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'

import useDisclosure from '@/hooks/useDisclosure'
import useToggleArray from '@/hooks/useToggleArray'
import Text from '@/components/common/Text'
import ClassInfoTable, { type ClassInfoField } from './_components/ClassInfoTable/ClassInfoTable'
import StudentTable from '../_components/StudentTable/StudentTable'
import DangerSection from './_components/DangerSection/DangerSection'
import { dangerRowStyle } from './_components/DangerSection/DangerSection.css'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import PencilIcon from '@/assets/icons/icon-pencil-01.svg'
import EnrollStudentsModal from '@/components/student/EnrollStudentsModal/EnrollStudentsModal'
import ConfirmModal from '@/components/mobile/ResponsiveConfirmModal'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileClassDetail from '../_components/MobileManagement/MobileClassDetail'
import { UnsavedChangesGuard, useRequestLeave } from '@/components/common/UnsavedChangesGuard'
import { classService, type ClassDetail } from '@/services/class'
import { objectParticle } from '@/lib/objectParticle'
import { templateService, type Template } from '@/services/template'
import { useToastStore } from '@/stores/toastStore'
import type { Student } from '@/types/student'
import { sortStudentsByNameKo } from '@/lib/sortStudents'
import { backButtonStyle } from '../management.css'
import {
  pageStyle,
  headerRowStyle,
  titleGroupStyle,
  headerActionsStyle,
  editButtonStyle,
  cancelButtonStyle,
  saveButtonStyle,
  sectionStyle,
  sectionHeaderStyle,
  rosterActionsStyle,
  selectAllButtonStyle,
  deleteStudentsButtonStyle,
  enrollButtonStyle,
} from './classDetail.css'

interface ClassDraft {
  name: string
  academyName: string
  dayOfWeek: number[]
  defaultTemplateId: number | null
}

function draftFromClass(detail: ClassDetail): ClassDraft {
  return {
    name: detail.name,
    academyName: detail.academy_name,
    dayOfWeek: detail.schedules.map((schedule) => schedule.day_of_week),
    defaultTemplateId: detail.default_template_id ?? null,
  }
}

function sameDraft(left: ClassDraft, right: ClassDraft) {
  if (
    left.name !== right.name ||
    left.academyName !== right.academyName ||
    left.defaultTemplateId !== right.defaultTemplateId
  ) {
    return false
  }
  if (left.dayOfWeek.length !== right.dayOfWeek.length) return false
  const days = (values: number[]) => [...values].sort((a, b) => a - b)
  return days(left.dayOfWeek).every((day, index) => day === days(right.dayOfWeek)[index])
}

function DetailBackButton() {
  const requestLeave = useRequestLeave()
  return (
    <button type="button" onClick={() => requestLeave('back')} className={backButtonStyle}>
      <ArrowLeftIcon width={24} height={24} />
    </button>
  )
}

export default function ClassDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const classId = Number(id)
  const router = useRouter()
  const isPhone = useIsPhone()
  const addToast = useToastStore((s) => s.addToast)
  const addStudent = useDisclosure()
  const endClass = useDisclosure()
  const deleteClass = useDisclosure()

  const [classDetail, setClassDetail] = useState<ClassDetail | null>(null)
  const [templates, setTemplates] = useState<Template[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [draft, setDraft] = useState<ClassDraft | null>(null)
  const [activeField, setActiveField] = useState<ClassInfoField | null>(null)
  const [removeStudentsOpen, setRemoveStudentsOpen] = useState(false)
  const [pendingAdds, setPendingAdds] = useState<Student[]>([])
  const [pendingRemoveIds, setPendingRemoveIds] = useState<number[]>([])
  const savingRef = useRef(false)
  const {
    items: selectedStudentIds,
    toggle: toggleStudentSelect,
    set: setSelectedStudentIds,
  } = useToggleArray<number>()

  useEffect(() => {
    let cancelled = false
    Promise.all([
      classService.getClass(classId),
      templateService.getTemplates().catch(() => [] as Template[]),
    ])
      .then(([data, templateList]) => {
        if (cancelled) return
        setClassDetail(data)
        setStudents(sortStudentsByNameKo(data.students))
        setTemplates(templateList)
        // 모바일 반 목록 메뉴의 '반 수정'으로 들어오면 바로 수정한다.
        if (new URLSearchParams(window.location.search).get('edit') === '1') {
          window.history.replaceState(window.history.state, '', window.location.pathname)
          setDraft(draftFromClass(data))
          setEditing(true)
        }
      })
      .catch(() => {
        if (cancelled) return
        addToast({ variant: 'error', message: '반 정보를 불러오지 못했어요.' })
        router.push('/management')
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [classId])

  const exitEdit = () => {
    setEditing(false)
    setDraft(null)
    setActiveField(null)
    setSelectedStudentIds([])
    setRemoveStudentsOpen(false)
    setPendingAdds([])
    setPendingRemoveIds([])
  }

  const startEdit = () => {
    if (!classDetail) return
    setDraft(draftFromClass(classDetail))
    setActiveField(null)
    setSelectedStudentIds([])
    setEditing(true)
  }

  const handleSave = async (): Promise<boolean> => {
    if (!draft || !classDetail || savingRef.current) return false
    const name = draft.name.trim()
    const academyName = draft.academyName.trim()
    if (!name) {
      addToast({ variant: 'error', message: '반 이름을 입력해 주세요.' })
      return false
    }
    if (!academyName) {
      addToast({ variant: 'error', message: '학원명을 입력해 주세요.' })
      return false
    }
    if (draft.dayOfWeek.length === 0) {
      addToast({ variant: 'error', message: '수업 요일을 선택해 주세요.' })
      return false
    }
    const infoChanged = !sameDraft(draft, draftFromClass(classDetail))
    const adds = pendingAdds
    const removes = pendingRemoveIds
    savingRef.current = true
    setSaving(true)
    try {
      if (infoChanged) {
        await classService.updateClass(classId, {
          name,
          academy_name: academyName,
          day_of_week: draft.dayOfWeek,
          default_template_id: draft.defaultTemplateId,
        })
      }
      if (removes.length > 0) {
        await Promise.all(removes.map((studentId) => classService.removeStudent(classId, studentId)))
      }
      if (adds.length > 0) {
        await classService.addStudents(
          classId,
          adds.map((student) => student.id),
        )
      }
      const fresh = await classService.getClass(classId)
      setClassDetail(fresh)
      setStudents(sortStudentsByNameKo(fresh.students))
      exitEdit()
      addToast({ variant: 'success', message: '변경 내용이 저장됐어요.' })
      return true
    } catch {
      addToast({ variant: 'error', message: '저장에 실패했어요.' })
      const fresh = await classService.getClass(classId).catch(() => null)
      if (fresh) {
        const savedIds = new Set(fresh.students.map((student) => student.id))
        setClassDetail(fresh)
        setStudents(sortStudentsByNameKo(fresh.students))
        setPendingAdds((prev) => prev.filter((student) => !savedIds.has(student.id)))
        setPendingRemoveIds((prev) => prev.filter((id) => savedIds.has(id)))
      }
      return false
    } finally {
      savingRef.current = false
      setSaving(false)
    }
  }

  const handleRemoveSelected = () => {
    if (selectedStudentIds.length === 0) return
    const removing = new Set(selectedStudentIds)
    setPendingAdds((prev) => prev.filter((student) => !removing.has(student.id)))
    setPendingRemoveIds((prev) => {
      const saved = students.filter((student) => removing.has(student.id)).map((student) => student.id)
      return [...new Set([...prev, ...saved])]
    })
    setSelectedStudentIds([])
    setRemoveStudentsOpen(false)
  }

  const handleEndClass = async () => {
    try {
      await classService.endClass(classId)
      addToast({ variant: 'success', message: '반이 종료됐어요.' })
      endClass.close()
      router.push('/management')
    } catch {
      addToast({ variant: 'error', message: '반 종료에 실패했어요.' })
    }
  }

  const handleDeleteClass = async () => {
    try {
      await classService.deleteClass(classId)
      addToast({ variant: 'success', message: '반이 삭제됐어요.' })
      deleteClass.close()
      router.push('/management')
    } catch {
      addToast({ variant: 'error', message: '반 삭제에 실패했어요.' })
    }
  }

  if (isLoading || !classDetail || isPhone == null) return null

  const info = editing && draft ? draft : draftFromClass(classDetail)
  const removedIds = new Set(pendingRemoveIds)
  const visibleStudents = sortStudentsByNameKo([
    ...students.filter((student) => !removedIds.has(student.id)),
    ...pendingAdds.filter((student) => !removedIds.has(student.id)),
  ])
  const infoDirty = editing && draft != null && !sameDraft(draft, draftFromClass(classDetail))
  const dirty = infoDirty || pendingAdds.length > 0 || pendingRemoveIds.length > 0
  const selectableStudents = visibleStudents.filter((student) => !student.locked)
  const allStudentsSelected =
    selectableStudents.length > 0 &&
    selectableStudents.every((student) => selectedStudentIds.includes(student.id))

  const enrollModal = (
    <EnrollStudentsModal
      isOpen={addStudent.isOpen}
      onClose={addStudent.close}
      className={classDetail.name}
      currentStudentIds={visibleStudents.map((student) => student.id)}
      onConfirm={(_ids, picked = []) => {
        const pickedIds = new Set(picked.map((student) => student.id))
        setPendingRemoveIds((prev) => prev.filter((id) => !pickedIds.has(id)))
        setPendingAdds((prev) => {
          const known = new Set([
            ...students.map((student) => student.id),
            ...prev.map((student) => student.id),
          ])
          return [...prev, ...picked.filter((student) => !known.has(student.id))]
        })
        addStudent.close()
      }}
    />
  )

  const confirmModals = (
    <>
      <ConfirmModal
        isOpen={removeStudentsOpen}
        onClose={() => setRemoveStudentsOpen(false)}
        onConfirm={handleRemoveSelected}
        size="confirm"
        buttonSize="form"
        title={`선택한 ${selectedStudentIds.length}명의 학생을 ${classDetail.name}에서 제거할까요?`}
        descriptions={['반에서 제거되지만 학생 정보는 그대로 남아요.']}
        confirmLabel="빼기"
        confirmVariant="danger"
      />

      <ConfirmModal
        isOpen={endClass.isOpen}
        onClose={endClass.close}
        onConfirm={handleEndClass}
        size="confirm"
        buttonSize="form"
        title={`${classDetail.name}${objectParticle(classDetail.name)} 종료할까요?`}
        descriptions={['수업 입력 목록에서 빠지고,', '지금까지의 기록은 그대로 남아요.']}
        confirmLabel="종료"
        confirmVariant="primary"
      />

      <ConfirmModal
        isOpen={deleteClass.isOpen}
        onClose={deleteClass.close}
        onConfirm={handleDeleteClass}
        size="confirm"
        buttonSize="form"
        title={`${classDetail.name}${objectParticle(classDetail.name)} 삭제할까요?`}
        descriptions={['학생 배정이 풀리고, 지금까지의 수업 기록은 그대로 남아요.']}
        confirmLabel="지우기"
        confirmVariant="danger"
      />
    </>
  )

  return (
    <UnsavedChangesGuard
      mobileDialog
      dirty={dirty}
      onSave={handleSave}
      title="저장하지 않은 변경이 있어요"
      description="이 페이지를 나가려면 저장이 필요해요."
    >
    {isPhone ? (
      <>
        <MobileClassDetail
          savedName={classDetail.name}
          info={info}
          templates={templates}
          students={visibleStudents}
          editing={editing}
          saving={saving}
          selectedIds={selectedStudentIds}
          canSelectAll={selectableStudents.length > 0}
          onEdit={startEdit}
          onCancel={exitEdit}
          onSave={() => void handleSave()}
          onChange={(patch) => setDraft((prev) => (prev ? { ...prev, ...patch } : prev))}
          onToggleDay={(day) =>
            setDraft((prev) =>
              prev
                ? {
                    ...prev,
                    dayOfWeek: prev.dayOfWeek.includes(day)
                      ? prev.dayOfWeek.filter((value) => value !== day)
                      : [...prev.dayOfWeek, day],
                  }
                : prev,
            )
          }
          onToggleStudent={toggleStudentSelect}
          onSelectAll={() =>
            setSelectedStudentIds(allStudentsSelected ? [] : selectableStudents.map((student) => student.id))
          }
          onRemove={() => setRemoveStudentsOpen(true)}
          onEnroll={addStudent.open}
          onEnd={endClass.open}
          onDelete={deleteClass.open}
        />
        {enrollModal}
        {confirmModals}
      </>
    ) : (
    <div className={pageStyle}>
      <div className={headerRowStyle}>
        <div className={titleGroupStyle}>
          <DetailBackButton />
          <Text variant="display" as="h1">
            {info.name || classDetail.name}
          </Text>
        </div>
        <div className={headerActionsStyle}>
          {editing ? (
            <>
              <button type="button" className={cancelButtonStyle} onClick={exitEdit} disabled={saving}>
                취소하기
              </button>
              <button type="button" className={saveButtonStyle} onClick={() => void handleSave()} disabled={saving}>
                저장하기
              </button>
            </>
          ) : (
            <button type="button" className={editButtonStyle} onClick={startEdit}>
              <PencilIcon width={16} height={16} />
              수정
            </button>
          )}
        </div>
      </div>

      <section className={sectionStyle}>
        <Text variant="headingMd">반 정보</Text>
        <ClassInfoTable
          name={info.name}
          academyName={info.academyName}
          dayOfWeek={info.dayOfWeek}
          defaultTemplateId={info.defaultTemplateId}
          templates={templates}
          editing={editing}
          activeField={editing ? activeField : null}
          onEditField={setActiveField}
          onChangeName={(value) => setDraft((prev) => (prev ? { ...prev, name: value } : prev))}
          onChangeAcademy={(value) => setDraft((prev) => (prev ? { ...prev, academyName: value } : prev))}
          onChangeTemplate={(templateId) =>
            setDraft((prev) => (prev ? { ...prev, defaultTemplateId: templateId } : prev))
          }
          onToggleDay={(day) =>
            setDraft((prev) => {
              if (!prev) return prev
              const selected = prev.dayOfWeek.includes(day)
              return {
                ...prev,
                dayOfWeek: selected
                  ? prev.dayOfWeek.filter((value) => value !== day)
                  : [...prev.dayOfWeek, day],
              }
            })
          }
        />
      </section>

      <section className={sectionStyle}>
        <div className={sectionHeaderStyle}>
          <Text variant="headingMd">학생 명단</Text>
          {editing ? (
            <div className={rosterActionsStyle}>
              <button
                type="button"
                className={selectAllButtonStyle}
                disabled={selectableStudents.length === 0}
                onClick={() =>
                  setSelectedStudentIds(
                    allStudentsSelected ? [] : selectableStudents.map((student) => student.id),
                  )
                }
              >
                전체 선택
              </button>
              <button
                type="button"
                className={deleteStudentsButtonStyle}
                disabled={selectedStudentIds.length === 0}
                onClick={() => setRemoveStudentsOpen(true)}
              >
                삭제({selectedStudentIds.length})
              </button>
              <button type="button" className={enrollButtonStyle} onClick={addStudent.open}>
                학생 등록
              </button>
            </div>
          ) : null}
        </div>
        <StudentTable
          students={visibleStudents}
          middleColumns={[]}
          separateSchoolGrade
          selectionMode={editing}
          showCheckbox={editing}
          selectedIds={selectedStudentIds}
          onToggleSelect={toggleStudentSelect}
          onRowClick={editing ? undefined : (studentId) => router.push(`/students/${studentId}`)}
        />
        {enrollModal}
      </section>

      {editing ? (
        <div className={dangerRowStyle}>
          <DangerSection
            variant="end"
            title="반 종료"
            description={'학기가 끝났거나 더 이상 수업이 없다면\n반을 종료할 수 있어요.'}
            buttonLabel="반 종료하기"
            onConfirm={endClass.open}
          />
          <DangerSection
            variant="delete"
            title="반 삭제"
            description={'반을 삭제하면 학생 배정이 해제되지만,\n수업 기록은 그대로 남아요.'}
            buttonLabel="반 삭제하기"
            onConfirm={deleteClass.open}
          />
        </div>
      ) : null}

      {confirmModals}
    </div>
    )}
    </UnsavedChangesGuard>
  )
}
