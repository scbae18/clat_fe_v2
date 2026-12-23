import axiosInstance from '@/lib/api/axiosInstance'
import publicAxios from '@/lib/api/publicAxios'
import type { ApiStudentCheckLink } from '@/lib/attendanceUrls'

export type AttendanceCheckStatus = 'PRESENT' | 'LATE' | 'ABSENT'
export type AttendanceMethod = 'PHONE' | 'SHARED'

export interface AttendanceSessionByLesson {
  session_id: number | null
  code?: string
  expires_at?: string
  is_active?: boolean
  method?: AttendanceMethod
}

export interface CreateAttendanceSessionBody {
  lesson_record_id: number
  duration_minutes: number
  method?: AttendanceMethod
  notify_parent_on_checkin?: boolean
}

export interface CreateAttendanceSessionResult {
  session_id: number
  code: string
  expires_at: string
  student_count: number
  method?: AttendanceMethod
  alimtalk_blocked?: string | null
  /** Optional: server-built per-student URLs for Alimtalk; FE falls back if omitted. */
  student_links?: ApiStudentCheckLink[]
}

export interface AttendanceSessionStudentRow {
  student_id: number
  student_name: string
  status: AttendanceCheckStatus
  checked_at: string | null
  is_manual: boolean
  /** Optional: from GET session when BE provides it */
  check_url?: string | null
  /** 수업 표에 이미 적힌 출결. 코드를 넣기 전에는 이 값을 보여 준다. */
  lesson_value?: string | null
}

export interface AttendanceSessionDetail {
  session_id: number
  code: string
  started_at: string
  expires_at: string
  is_active: boolean
  method?: AttendanceMethod
  total_count: number
  present_count: number
  late_count: number
  absent_count: number
  students: AttendanceSessionStudentRow[]
}

type AnyRecord = Record<string, unknown>

function unwrapApiData(input: unknown): AnyRecord {
  let cur: unknown = input
  for (let i = 0; i < 4; i += 1) {
    if (
      cur &&
      typeof cur === 'object' &&
      'data' in (cur as Record<string, unknown>) &&
      (cur as Record<string, unknown>).data
    ) {
      cur = (cur as Record<string, unknown>).data
      continue
    }
    break
  }
  return (cur && typeof cur === 'object' ? cur : {}) as AnyRecord
}

function parseSessionBase(raw: AnyRecord) {
  const sessionIdRaw = raw.session_id ?? raw.sessionId ?? null
  const codeRaw = raw.code ?? ''
  const expiresRaw = raw.expires_at ?? raw.expiresAt ?? null
  const isActiveRaw = raw.is_active ?? raw.isActive
  return {
    session_id: typeof sessionIdRaw === 'number' ? sessionIdRaw : Number(sessionIdRaw || 0),
    code: String(codeRaw ?? ''),
    expires_at: expiresRaw ? String(expiresRaw) : '',
    is_active: typeof isActiveRaw === 'boolean' ? isActiveRaw : undefined,
    method: raw.method === 'SHARED' ? 'SHARED' as const : raw.method === 'PHONE' ? 'PHONE' as const : undefined,
  }
}

export const attendanceService = {
  async getParentNotifyDefault(): Promise<boolean> {
    const { data } = await axiosInstance.get('/attendance/sessions/parent-notify-default')
    const raw = unwrapApiData(data)
    return raw.notify_parent_on_checkin === true || raw.notifyParentOnCheckin === true
  },

  async getSessionByLesson(lessonRecordId: number): Promise<AttendanceSessionByLesson> {
    const { data } = await axiosInstance.get(`/attendance/sessions/by-lesson/${lessonRecordId}`)
    const raw = unwrapApiData(data)
    const base = parseSessionBase(raw)
    return {
      session_id: Number.isFinite(base.session_id) && base.session_id > 0 ? base.session_id : null,
      code: base.code || undefined,
      expires_at: base.expires_at || undefined,
      is_active: base.is_active,
      method: base.method,
    }
  },

  async createSession(body: CreateAttendanceSessionBody): Promise<CreateAttendanceSessionResult> {
    const { data } = await axiosInstance.post('/attendance/sessions', body)
    const raw = unwrapApiData(data)
    const base = parseSessionBase(raw)
    if (!Number.isFinite(base.session_id) || base.session_id <= 0 || !base.expires_at) {
      throw new Error('INVALID_ATTENDANCE_SESSION_RESPONSE')
    }
    return {
      session_id: base.session_id,
      code: base.code,
      expires_at: base.expires_at,
      student_count: Number(raw.student_count ?? raw.studentCount ?? 0),
      method: raw.method === 'SHARED' ? 'SHARED' : 'PHONE',
      alimtalk_blocked: typeof raw.alimtalk_blocked === 'string' ? raw.alimtalk_blocked : null,
      student_links: (raw.student_links ?? raw.studentLinks ?? []) as ApiStudentCheckLink[],
    }
  },

  async getSession(sessionId: number): Promise<AttendanceSessionDetail> {
    const { data } = await axiosInstance.get(`/attendance/sessions/${sessionId}`)
    const raw = unwrapApiData(data)
    const base = parseSessionBase(raw)
    return {
      session_id: base.session_id,
      code: base.code,
      started_at: String(raw.started_at ?? raw.startedAt ?? ''),
      expires_at: base.expires_at,
      is_active: base.is_active ?? true,
      method: base.method,
      total_count: Number(raw.total_count ?? raw.totalCount ?? 0),
      present_count: Number(raw.present_count ?? raw.presentCount ?? 0),
      late_count: Number(raw.late_count ?? raw.lateCount ?? 0),
      absent_count: Number(raw.absent_count ?? raw.absentCount ?? 0),
      students: (raw.students ?? []) as AttendanceSessionStudentRow[],
    }
  },

  async endSession(sessionId: number): Promise<{
    present_count: number
    late_count: number
    absent_count: number
  }> {
    const { data } = await axiosInstance.post(`/attendance/sessions/${sessionId}/end`)
    const raw = unwrapApiData(data)
    return {
      present_count: Number(raw.present_count ?? raw.presentCount ?? 0),
      late_count: Number(raw.late_count ?? raw.lateCount ?? 0),
      absent_count: Number(raw.absent_count ?? raw.absentCount ?? 0),
    }
  },

  async getKioskSession(sessionId: number): Promise<{
    session_id: number
    lesson_record_id: number
    method: AttendanceMethod
    class_name: string
    lesson_date: string
    expires_at: string
    is_active: boolean
    present_count: number
    late_count: number
    unchecked_count: number
    recent: Array<{
      student_name: string
      checked_at: string
      status: AttendanceCheckStatus
    }>
  }> {
    const { data } = await axiosInstance.get(`/attendance/sessions/${sessionId}/kiosk`)
    const raw = unwrapApiData(data)
    return {
      session_id: Number(raw.session_id ?? 0),
      lesson_record_id: Number(raw.lesson_record_id ?? 0),
      method: raw.method === 'SHARED' ? 'SHARED' : 'PHONE',
      class_name: String(raw.class_name ?? ''),
      lesson_date: String(raw.lesson_date ?? ''),
      expires_at: String(raw.expires_at ?? ''),
      is_active: raw.is_active !== false,
      present_count: Number(raw.present_count ?? 0),
      late_count: Number(raw.late_count ?? 0),
      unchecked_count: Number(raw.unchecked_count ?? 0),
      recent: Array.isArray(raw.recent)
        ? (raw.recent as Array<{
            student_name: string
            checked_at: string
            status: AttendanceCheckStatus
          }>)
        : [],
    }
  },

  async submitKioskCheck(
    sessionId: number,
    last4: string,
    studentId?: number
  ): Promise<
    | {
        need_pick: true
        last4: string
        candidates: Array<{ student_id: number; student_name: string }>
      }
    | {
        need_pick: false
        status: AttendanceCheckStatus
        student_name: string
        class_name: string
        checked_at: string
      }
  > {
    const { data } = await axiosInstance.post(`/attendance/sessions/${sessionId}/kiosk/check`, {
      last4,
      ...(studentId != null ? { student_id: studentId } : {}),
    })
    const raw = unwrapApiData(data)
    if (raw.need_pick === true) {
      return {
        need_pick: true,
        last4: String(raw.last4 ?? last4),
        candidates: Array.isArray(raw.candidates)
          ? (raw.candidates as Array<{ student_id: number; student_name: string }>)
          : [],
      }
    }
    return {
      need_pick: false,
      status: (raw.status as AttendanceCheckStatus) ?? 'PRESENT',
      student_name: String(raw.student_name ?? ''),
      class_name: String(raw.class_name ?? ''),
      checked_at: String(raw.checked_at ?? ''),
    }
  },

  async patchStudentStatus(
    sessionId: number,
    studentId: number,
    status: AttendanceCheckStatus
  ): Promise<void> {
    await axiosInstance.patch(`/attendance/sessions/${sessionId}/students/${studentId}`, { status })
  },

  /** Public student check-in screen */
  async getPublicCheckSession(
    sessionId: number,
    studentId: number,
    token: string
  ): Promise<{
    ok: boolean
    class_name?: string
    expires_at?: string
    lesson_date?: string
    student_name?: string | null
    already_checked?: boolean
    closed?: boolean
    message?: string
    reason_code?: string
    session_active?: boolean
    current_status?: AttendanceCheckStatus | null
  }> {
    const { data } = await publicAxios.get(`/attendance/public/sessions/${sessionId}`, {
      params: { student_id: studentId, t: token },
    })
    const raw = unwrapApiData(data)
    return raw as {
      ok: boolean
      class_name?: string
      expires_at?: string
      lesson_date?: string
      student_name?: string | null
      already_checked?: boolean
      closed?: boolean
      message?: string
      reason_code?: string
      session_active?: boolean
      current_status?: AttendanceCheckStatus | null
    }
  },

  async submitPublicCheckCode(
    sessionId: number,
    studentId: number,
    code: string,
    token: string
  ): Promise<{
    status: AttendanceCheckStatus
    class_name?: string
    lesson_date?: string
    checked_at?: string
  }> {
    const { data } = await publicAxios.post(`/attendance/public/sessions/${sessionId}/check`, {
      student_id: studentId,
      code,
      token,
    })
    const raw = unwrapApiData(data)
    return raw as {
      status: AttendanceCheckStatus
      class_name?: string
      lesson_date?: string
      checked_at?: string
    }
  },
}
