import axiosInstance from '@/lib/api/axiosInstance'
import type { HomeToday, WeekReport } from '@/types/home'

export const homeService = {
  async today(): Promise<HomeToday> {
    const { data } = await axiosInstance.get('/home/today')
    return data.data as HomeToday
  },

  async weekReport(classId?: number): Promise<WeekReport> {
    const { data } = await axiosInstance.get('/home/week-report', {
      params: classId ? { class_id: classId } : undefined,
    })
    return data.data as WeekReport
  },
}
