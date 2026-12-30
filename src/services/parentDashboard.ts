import publicAxios from '@/lib/api/publicAxios'

type ParentLessonSummary = {
  attendance: string | null
  scores: Array<{ name: string; value: string }>
  extra_items: Array<{ name: string; value: string }>
}

export type ParentDashboardSectionId =
  | 'feedback'
  | 'incomplete'
  | 'score_trend'
  | 'recent'
  | 'attendance_rate'

export type ParentDashboardSection = {
  id: ParentDashboardSectionId
  enabled: boolean
}

export const DEFAULT_PARENT_DASHBOARD_SECTIONS: ParentDashboardSection[] = [
  { id: 'feedback', enabled: true },
  { id: 'incomplete', enabled: true },
  { id: 'recent', enabled: true },
  { id: 'score_trend', enabled: false },
  { id: 'attendance_rate', enabled: false },
]

export type ParentScoreTrend = {
  item_name: string | null
  summary: string
  points: Array<{
    lesson_date: string
    value: string
    earned: number
    max?: number | null
    percent?: number | null
  }>
}

export type ParentAttendanceRate = {
  percent: number | null
  attended_count: number
  total_count: number
  month: string
}

export type ParentDashboardData = {
  legacy_redirect?: boolean
  token?: string
  lesson_id?: number
  student_name: string
  class_name: string
  academy_name: string
  lesson_date: string
  lesson_summary: ParentLessonSummary
  ai_feedback: string | null
  ai_feedback_status: 'ready' | 'pending' | 'failed'
  show_ai_label?: boolean
  incomplete_items: Array<{
    item_name: string
    note?: string | null
    lesson_date: string
    class_name: string
    template_name: string
  }>
  recent_lessons: Array<{
    lesson_date: string
    class_name: string
    template_name: string
    attendance: string | null
    scores: Array<{ item_name: string; value: string }>
  }>
  dashboard_layout?: { sections: ParentDashboardSection[] }
  score_trend?: ParentScoreTrend
  attendance_rate?: ParentAttendanceRate
}

export type ParentLessonListItem = {
  lesson_id: number
  lesson_date: string
  class_name: string
  template_name: string
}

export type ParentNoticeType = 'MAKEUP' | 'SCHEDULE' | 'PREP' | 'PROGRESS'

export type ParentNoticeItem = {
  batch_id: number
  sent_at: string
  body: string
  notice_type?: ParentNoticeType | null
  class_names?: string[]
}

function unwrapData<T>(input: unknown): T {
  let cur: unknown = input
  for (let i = 0; i < 4; i += 1) {
    if (cur && typeof cur === 'object' && 'data' in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>).data
      continue
    }
    break
  }
  return cur as T
}

export const parentDashboardService = {
  async getByToken(token: string, lessonId?: number): Promise<ParentDashboardData> {
    const { data } = await publicAxios.get(`/parent/${encodeURIComponent(token)}`, {
      params: lessonId ? { lesson: lessonId } : undefined,
    })
    return unwrapData<ParentDashboardData>(data)
  },

  async listLessons(token: string, page = 1): Promise<{ lessons: ParentLessonListItem[]; has_more: boolean }> {
    const { data } = await publicAxios.get(`/parent/${encodeURIComponent(token)}/lessons`, {
      params: { page },
    })
    return unwrapData<{ lessons: ParentLessonListItem[]; has_more: boolean }>(data)
  },

  async listNotices(token: string): Promise<{ notices: ParentNoticeItem[] }> {
    const { data } = await publicAxios.get(`/parent/${encodeURIComponent(token)}/notices`)
    return unwrapData<{ notices: ParentNoticeItem[] }>(data)
  },
}

