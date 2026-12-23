'use client'

import { ToastContainer } from '@/components/common/Toast'
import UserInitializer from '@/components/common/UserInitializer'

export default function AttendanceKioskLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <UserInitializer />
      {children}
      <ToastContainer />
    </>
  )
}
