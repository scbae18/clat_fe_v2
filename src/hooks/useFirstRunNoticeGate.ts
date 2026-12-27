'use client'

import { useEffect } from 'react'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import {
  canOpenFirstRunNotice,
  useFirstRunNoticeStore,
  type FirstRunNoticeId,
} from '@/stores/firstRunNoticeStore'
import { useUserStore } from '@/stores/userStore'

export function useFirstRunNoticeGate(id: FirstRunNoticeId) {
  const user = useUserStore((state) => state.user)
  const holdWhatsNew = useTutorial().holdWhatsNew
  const authGateOpen = Boolean(
    user?.needs_identity_verification || user?.needs_social_prompt || user?.needs_legal_consent,
  )
  const ready = useFirstRunNoticeStore((state) => state.ready)
  const open = useFirstRunNoticeStore((state) => state.open)
  const markReady = useFirstRunNoticeStore((state) => state.markReady)
  const setOpen = useFirstRunNoticeStore((state) => state.setOpen)
  const canOpen = canOpenFirstRunNotice(id, {
    hasUser: Boolean(user),
    holdWhatsNew,
    authGateOpen,
    ready,
    open,
  })

  useEffect(() => {
    return () => setOpen(id, false)
  }, [id, setOpen])

  return { canOpen, markReady, setOpen }
}
