import { useEffect, useMemo, useState } from 'react'

import {
  attendanceService,
  type AttendanceCheckStatus,
  type AttendanceSessionDetail,
} from '@/services/attendance'
import { useToastStore } from '@/stores/toastStore'

import { formatAttendanceRemaining, useRemainingSeconds } from './attendanceTime'

export type { AttendanceCheckStatus }

const POLL_MS = 2000

export type AttendanceDetailFilter = 'all' | 'present' | 'late' | 'unconfirmed'

type UseAttendanceDetailSessionParams = {
  isOpen: boolean
  sessionId: number
}

/** 코드를 넣지 않았고 선생님이 직접 고치지도 않은 학생. */
export function isUnconfirmedStudent(row: {
  checked_at: string | null
  is_manual: boolean
}) {
  return !row.checked_at && !row.is_manual
}

export function useAttendanceDetailSession({
  isOpen,
  sessionId,
}: UseAttendanceDetailSessionParams) {
  const [detail, setDetail] = useState<AttendanceSessionDetail | null>(null)
  const [patching, setPatching] = useState<number | null>(null)
  const [filter, setFilter] = useState<AttendanceDetailFilter>('all')
  const addToast = useToastStore((s) => s.addToast)

  const remainingSec = useRemainingSeconds(detail?.expires_at ?? null)

  useEffect(() => {
    if (!isOpen) {
      setDetail(null)
      setFilter('all')
      return
    }

    let cancelled = false

    const load = async () => {
      try {
        const d = await attendanceService.getSession(sessionId)
        if (!cancelled) setDetail(d)
      } catch {
        if (!cancelled) setDetail(null)
      }
    }

    void load()
    const id = setInterval(load, POLL_MS)
    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [isOpen, sessionId])

  const filteredStudents = useMemo(() => {
    const list = detail?.students ?? []
    if (filter === 'all') return list
    if (filter === 'present') return list.filter((s) => s.status === 'PRESENT')
    if (filter === 'late') return list.filter((s) => s.status === 'LATE')
    return list.filter(isUnconfirmedStudent)
  }, [detail?.students, filter])

  const counts = useMemo(() => {
    const list = detail?.students ?? []
    return {
      total: detail?.total_count ?? 0,
      present: detail?.present_count ?? 0,
      late: detail?.late_count ?? 0,
      unconfirmed: list.filter(isUnconfirmedStudent).length,
    }
  }, [detail])

  const onStatusChange = async (studentId: number, st: AttendanceCheckStatus) => {
    setPatching(studentId)
    try {
      await attendanceService.patchStudentStatus(sessionId, studentId, st)
      const d = await attendanceService.getSession(sessionId)
      setDetail(d)
    } catch {
      addToast({ variant: 'error', message: '수정에 실패했어요.' })
    } finally {
      setPatching(null)
    }
  }

  return {
    detail,
    patching,
    filter,
    setFilter,
    remainingSec,
    remainingLabel: formatAttendanceRemaining(remainingSec),
    filteredStudents,
    counts,
    onStatusChange,
  }
}
