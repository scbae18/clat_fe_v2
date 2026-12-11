export interface CalendarEventStudent {
  student_id: number
  student_name: string
}

export interface CalendarEventClass {
  class_id: number
  class_name: string
}

export const CALENDAR_COLORS = [
  { id: 'lesson', label: '수업' },
  { id: 'consult', label: '상담' },
  { id: 'notice', label: '공지' },
  { id: 'exam', label: '시험' },
  { id: 'other', label: '기타' },
] as const

export type CalendarEventColor = (typeof CALENDAR_COLORS)[number]['id']

export interface CalendarEvent {
  id: number
  event_date: string
  body: string
  done: boolean
  color: CalendarEventColor
  audience: string
  classes: CalendarEventClass[]
  students: CalendarEventStudent[]
}
