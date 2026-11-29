import axiosInstance from '@/lib/api/axiosInstance'

type Envelope<T> = { success: boolean; data: T }

export type HelpNotice = {
  id: number
  title: string
  body: string
  pinned: boolean
  is_active: boolean
  created_at: string
  updated_at: string
}

export type HelpFeedback = {
  id: number
  body: string
  created_at: string
  user: { id: number; name: string; email: string }
}

export const helpCenter = {
  async listNotices() {
    const { data } = await axiosInstance.get<Envelope<HelpNotice[]>>('/help/notices')
    return data.data
  },

  async sendFeedback(body: string) {
    const { data } = await axiosInstance.post<Envelope<{ id: number }>>('/help/feedback', { body })
    return data.data
  },
}
