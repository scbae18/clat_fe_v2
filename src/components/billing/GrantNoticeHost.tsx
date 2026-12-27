'use client'

import { useEffect, useState } from 'react'
import { useFirstRunNoticeGate } from '@/hooks/useFirstRunNoticeGate'
import { billingService, type GrantNotice } from '@/services/billing'
import { useUserStore } from '@/stores/userStore'
import GrantNoticeModal from './GrantNoticeModal'

export default function GrantNoticeHost() {
  const user = useUserStore((s) => s.user)
  const { canOpen, markReady, setOpen } = useFirstRunNoticeGate('grant')
  const [notice, setNotice] = useState<GrantNotice | null>(null)
  const open = Boolean(canOpen && notice)

  useEffect(() => {
    setNotice(null)
    if (!user) return
    let cancelled = false
    ;(async () => {
      try {
        const current = await billingService.grantNotice()
        if (!cancelled) setNotice(current)
      } catch {
        // 안내가 없어도 앱은 그대로 쓴다.
      } finally {
        if (!cancelled) markReady('grant')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [markReady, user])

  useEffect(() => {
    setOpen('grant', open)
  }, [open, setOpen])

  return <GrantNoticeModal notice={open ? notice : null} onDone={() => setNotice(null)} />
}
