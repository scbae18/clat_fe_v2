import type { ItemSource } from '@/lib/lessonItemRef'

export type Attendance = string | null
export type CompletionStatus = '완료' | '미완료' | null

export interface LessonStudentItem {
  item_id: number
  source: ItemSource
  value: string
  is_completed?: boolean | null
}

export interface LessonStudent {
  id: number
  name: string
  attendance: Attendance
  items: LessonStudentItem[]
  /** 학생 번호. 출결 알림톡 수신 여부 판단에 쓴다. 없으면 미확인. */
  phone?: string
  locked?: boolean
}
