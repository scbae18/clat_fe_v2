import { useEffect, useState } from 'react'

import useToggleArray from '@/hooks/useToggleArray'
import { hangulIncludes } from '@/lib/hangulSearch'
import { studentService } from '@/services/student'
import type { Student } from '@/types/student'

type UseEnrollStudentsModalParams = {
  isOpen: boolean
  currentStudentIds?: number[]
  /** 수업 입력: 이미 있는 학생을 숨기지 않고 선택 불가로 둔다. 반 추가는 숨긴다. */
  disableExisting?: boolean
  onClose: () => void
  onConfirm: (studentIds: number[], students?: Student[]) => void
}

export function useEnrollStudentsModal({
  isOpen,
  currentStudentIds = [],
  disableExisting = false,
  onClose,
  onConfirm,
}: UseEnrollStudentsModalParams) {
  const [search, setSearch] = useState('')
  const [candidates, setCandidates] = useState<Student[]>([])
  const { items: selectedIds, toggle: toggleSelect, reset: resetIds } = useToggleArray<number>()

  useEffect(() => {
    if (!isOpen) return
    studentService.getStudents().then((res) => setCandidates(res.data))
  }, [isOpen])

  const isExisting = (id: number) => disableExisting && currentStudentIds.includes(id)

  const filtered = candidates
    .filter((s) => disableExisting || !currentStudentIds.includes(s.id))
    .filter((s) => hangulIncludes(s.name, search) || hangulIncludes(s.school_name ?? '', search))
    .sort((a, b) => a.name.localeCompare(b.name, 'ko'))

  const toggleStudent = (id: number) => {
    if (isExisting(id)) return
    toggleSelect(id)
  }

  const handleClose = () => {
    setSearch('')
    resetIds()
    onClose()
  }

  const handleConfirm = () => {
    const picked = candidates.filter(
      (student) => selectedIds.includes(student.id) && !isExisting(student.id),
    )
    onConfirm(
      picked.map((student) => student.id),
      picked,
    )
    handleClose()
  }

  return {
    search,
    setSearch,
    filtered,
    selectedIds,
    isExisting,
    toggleSelect: toggleStudent,
    handleClose,
    handleConfirm,
    canSubmit: selectedIds.length > 0,
  }
}
