'use client'

import { useEffect } from 'react'
import { useFirstRunNoticeStore } from '@/stores/firstRunNoticeStore'
import { useUserStore } from '@/stores/userStore'

export default function FirstRunNoticeSync() {
  const userId = useUserStore((state) => state.user?.id ?? null)
  const reset = useFirstRunNoticeStore((state) => state.reset)

  useEffect(() => {
    reset()
  }, [reset, userId])

  return null
}
