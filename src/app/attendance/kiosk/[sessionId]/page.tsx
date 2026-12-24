'use client'

import { use } from 'react'
import AttendanceKioskScreen from '@/components/attendance/AttendanceKioskScreen'

export default function AttendanceKioskPage({
  params,
}: {
  params: Promise<{ sessionId: string }>
}) {
  const { sessionId } = use(params)
  const id = Number(sessionId)
  if (!Number.isFinite(id) || id <= 0) return null
  return <AttendanceKioskScreen sessionId={id} />
}
