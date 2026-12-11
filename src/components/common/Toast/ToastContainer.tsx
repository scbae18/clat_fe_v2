'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'
import { useToastStore } from '@/stores/toastStore'
import Toast from './Toast'
import { containerStyle, lessonHeaderClearanceStyle } from './Toast.css'

export default function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts)
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const lessonDetail = /^\/lesson\/\d+/.test(pathname ?? '')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return createPortal(
    <div className={lessonDetail ? `${containerStyle} ${lessonHeaderClearanceStyle}` : containerStyle}>
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} />
      ))}
    </div>,
    document.body,
  )
}
