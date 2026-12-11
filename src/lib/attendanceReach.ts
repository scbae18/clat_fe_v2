export type AttendanceReachStudent = {
  id: number
  name: string
  phone?: string
  locked?: boolean
}

/** 출결 알림톡을 받을 수 있는 학생과, 번호가 없어 못 받는 학생. 잠긴 학생은 세션 대상이 아니다. */
export function splitAttendanceRecipients<T extends AttendanceReachStudent>(students: T[]) {
  const eligible = students.filter((student) => !student.locked)
  const reachable = eligible.filter((student) => (student.phone ?? '').trim().length > 0)
  const unreachable = eligible.filter((student) => (student.phone ?? '').trim().length === 0)
  return { reachable, unreachable }
}
