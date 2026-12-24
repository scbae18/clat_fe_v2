import axiosInstance from '@/lib/api/axiosInstance'
import {
  DEFAULT_PARENT_DASHBOARD_SECTIONS,
  type ParentDashboardSection,
} from '@/services/parentDashboard'

export type ParentDashboardSettings = {
  sections: ParentDashboardSection[]
}

function unwrap(input: unknown): ParentDashboardSettings {
  let cur: unknown = input
  for (let i = 0; i < 3; i += 1) {
    if (cur && typeof cur === 'object' && 'data' in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>).data
      continue
    }
    break
  }
  const sections = (cur as { sections?: unknown } | null)?.sections
  if (!Array.isArray(sections)) return { sections: DEFAULT_PARENT_DASHBOARD_SECTIONS }
  return { sections: sections as ParentDashboardSection[] }
}

export const parentDashboardSettingsService = {
  async get(): Promise<ParentDashboardSettings> {
    const { data } = await axiosInstance.get('/parent-dashboard-settings')
    return unwrap(data)
  },

  async save(sections: ParentDashboardSection[]): Promise<ParentDashboardSettings> {
    const { data } = await axiosInstance.put('/parent-dashboard-settings', { sections })
    return unwrap(data)
  },

  async reset(): Promise<ParentDashboardSettings> {
    const { data } = await axiosInstance.post('/parent-dashboard-settings/reset')
    return unwrap(data)
  },
}
