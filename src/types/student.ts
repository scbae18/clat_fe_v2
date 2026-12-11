export interface StudentClass {
  id: number
  name: string
  academy_name?: string
}

export interface StudentStats {
  total_complete_items: number
  total_incomplete_items: number
  completion_rate: number
  monthly_completion_rate?: number
  monthly_attendance_rate?: number
  recent_scores?: unknown[]
}

export interface Student {
  id: number
  name: string
  phone: string
  parent_phone: string
  parent_phone_2?: string
  school_name?: string
  grade?: string
  memo?: string
  classes: StudentClass[]
  completion_rate: number
  total_incomplete_items: number
  /** 명시적 완료/미완료 건수. 완료형이 없으면 0 */
  total_tracked_items?: number
  /** 저장된 수업에 이 학생의 칸이 하나라도 있으면 true */
  has_lesson_record?: boolean
  locked?: boolean
}

export interface AttentionReason {
  code: string
  text: string
  lesson_date: string
  class_name: string
}

export interface AttentionStudent {
  student_id: number
  student_name: string
  class_names: string[]
  has_lesson_today: boolean
  reasons: AttentionReason[]
}

export interface IncompleteItem {
  source?: 'template' | 'adhoc'
  lesson_student_data_id?: number
  lesson_adhoc_student_data_id?: number
  item_name: string
  note?: string | null
  lesson_date: string
  class_name: string
  template_name: string
}

export interface StudentDetail {
  id: number
  name: string
  phone: string
  parent_phone: string
  parent_phone_2?: string
  school_name: string
  grade?: string
  memo?: string
  classes: StudentClass[]
  stats: StudentStats
  incomplete_items: IncompleteItem[]
  attention_reasons?: AttentionReason[]
  locked?: boolean
}