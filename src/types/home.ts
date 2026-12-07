export type BriefingKind =
  | 'SCHEDULE_BLOCKED'
  | 'LESSON_MISSING'
  | 'LESSON_INPUT'
  | 'LESSON_UNSENT'
  | 'LESSON_SCHEDULED'
  | 'CALENDAR'

export interface BriefingItem {
  kind: BriefingKind
  title: string
  sub: string
  href: string
  action_label: string
  lesson_id?: number
  class_id?: number
  event_id?: number
}

export interface HomeToday {
  date: string
  greeting: string
  summary: string
  items: BriefingItem[]
}

export interface WeekReportClass {
  id: number
  name: string
}

export interface WeekReport {
  week_start: string
  week_label: string
  as_of: string
  classes: WeekReportClass[]
  lesson_count: number
  student_count: number
  attendance_rate: number | null
  attendance: { present: number; late: number; absent: number; other: number }
  completion_rate: number | null
  completion_delta: number | null
  learning_rate: number | null
  trend: Array<{
    week_start: string
    label: string
    learning_rate: number | null
    completion_rate: number | null
  }>
  class_completion: Array<{ class_id: number; class_name: string; rate: number | null }>
  class_summary: {
    class_id: number
    class_name: string
    score_average: number | null
    score_delta: number | null
    completion_note: string | null
    attention: Array<{ student_id: number; student_name: string; text: string }>
  } | null
}
