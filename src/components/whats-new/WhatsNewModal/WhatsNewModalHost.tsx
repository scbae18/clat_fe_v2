'use client'

import { useEffect, useState } from 'react'
import WhatsNewModal from '@/components/whats-new/WhatsNewModal/WhatsNewModal'
import { useFirstRunNoticeGate } from '@/hooks/useFirstRunNoticeGate'
import { updateNotices } from '@/services/updateNotices'
import { useUserStore } from '@/stores/userStore'
import { whatsNewStorageKey, type UpdateNotice } from '@/lib/whatsNew'

export default function WhatsNewModalHost() {
  const user = useUserStore((s) => s.user)
  const { canOpen, markReady, setOpen } = useFirstRunNoticeGate('whatsNew')
  const [pending, setPending] = useState<UpdateNotice | null>(null)
  const open = Boolean(canOpen && pending)

  useEffect(() => {
    setPending(null)
    if (!user) return
    let cancelled = false
    ;(async () => {
      try {
        const current = await updateNotices.getCurrent()
        if (cancelled) return
        if (!current) {
          markReady('whatsNew')
          return
        }
        const seen = window.localStorage.getItem(whatsNewStorageKey(user.id, current.id))
        if (seen === '1') {
          markReady('whatsNew')
          return
        }
        setPending(current)
        markReady('whatsNew')
      } catch {
        if (!cancelled) markReady('whatsNew')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [markReady, user])

  useEffect(() => {
    setOpen('whatsNew', open)
  }, [open, setOpen])

  const dismiss = () => {
    if (user && pending) {
      window.localStorage.setItem(whatsNewStorageKey(user.id, pending.id), '1')
    }
    setPending(null)
  }

  return (
    <WhatsNewModal
      isOpen={open}
      content={pending}
      onClose={dismiss}
    />
  )
}
