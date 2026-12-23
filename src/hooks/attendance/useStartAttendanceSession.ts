import { useState } from 'react'

import { attendanceService, type AttendanceMethod } from '@/services/attendance'
import { useAttendanceSessionStore } from '@/stores/attendanceSessionStore'
import { useToastStore } from '@/stores/toastStore'
import {
  resolveStudentCheckLinks,
  type ResolvedStudentCheckLink,
} from '@/lib/attendanceUrls'
import { reportTutorialAction } from '@/features/tutorial/tutorialEvents'

export type AttendanceStudentRef = {
  id: number
  name: string
  phone?: string
  locked?: boolean
}

type UseStartAttendanceSessionParams = {
  lessonRecordId: number
  className: string
  students: AttendanceStudentRef[]
  onStarted?: (method: AttendanceMethod, sessionId: number) => void
}

export function useStartAttendanceSession({
  lessonRecordId,
  className,
  students,
  onStarted,
}: UseStartAttendanceSessionParams) {
  const [submitting, setSubmitting] = useState(false)
  const setActive = useAttendanceSessionStore((s) => s.setActive)
  const addToast = useToastStore((s) => s.addToast)

  const start = async (
    durationMinutes: number,
    method: AttendanceMethod = 'PHONE',
    notifyParentOnCheckin = false,
  ) => {
    setSubmitting(true)
    try {
      const res = await attendanceService.createSession({
        lesson_record_id: lessonRecordId,
        duration_minutes: durationMinutes,
        method,
        notify_parent_on_checkin: notifyParentOnCheckin,
      })
      if (!res.session_id || !res.expires_at) throw new Error('INVALID_SESSION')
      const studentLinks: ResolvedStudentCheckLink[] =
        method === 'SHARED'
          ? []
          : resolveStudentCheckLinks(res.session_id, students, res.student_links)
      setActive({
        sessionId: res.session_id,
        lessonRecordId,
        className,
        code: res.code,
        expiresAt: res.expires_at,
        method,
        studentLinks,
      })
      addToast({ variant: 'success', message: '출결이 시작됐어요.' })
      if (method === 'PHONE' && res.alimtalk_blocked === 'QUOTA') {
        addToast({
          variant: 'warning',
          message: '알림톡이 모자라 출결 안내를 보내지 못했어요.',
        })
      }
      if (method === 'PHONE' && reportTutorialAction('attendance-opened')) {
        useAttendanceSessionStore.getState().bumpAttendanceDetail()
      }
      onStarted?.(method, res.session_id)
      return true
    } catch {
      addToast({ variant: 'error', message: '출결 시작에 실패했어요.' })
      return false
    } finally {
      setSubmitting(false)
    }
  }

  return { start, submitting }
}
