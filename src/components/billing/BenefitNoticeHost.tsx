'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { requestOpenPlanFromBenefit } from '@/lib/billingCard'
import { useFirstRunNoticeGate } from '@/hooks/useFirstRunNoticeGate'
import { isEnforcedBilling } from '@/lib/billingView'
import { billingService } from '@/services/billing'
import { useUserStore } from '@/stores/userStore'
import BenefitNoticeModal from './BenefitNoticeModal'

const NEVER_SHOW_KEY = 'clat.billing.benefitCardNeverShow'
const LEGACY_DISMISS_KEY = 'clat.billing.benefitCardDismissed'

export default function BenefitNoticeHost() {
  const user = useUserStore((state) => state.user)
  const { canOpen, markReady, setOpen } = useFirstRunNoticeGate('benefit')
  const router = useRouter()
  const [closed, setClosed] = useState(false)
  const [neverShow, setNeverShow] = useState(false)
  const [sessionReady, setSessionReady] = useState(false)
  useEffect(() => {
    sessionStorage.removeItem(LEGACY_DISMISS_KEY)
    setClosed(false)
    setNeverShow(localStorage.getItem(NEVER_SHOW_KEY) === '1')
    setSessionReady(true)
  }, [user?.id])
  const meQuery = useQuery({
    queryKey: ['billing', 'me'],
    queryFn: () => billingService.me(),
    enabled: Boolean(user),
    refetchOnWindowFocus: false,
  })
  const me = isEnforcedBilling(meQuery.data) ? meQuery.data : null
  const months = me?.pending_benefit?.months ?? 0
  const eligible = Boolean(sessionReady && user && !closed && !neverShow && me && months > 0 && !me.card)
  const open = Boolean(canOpen && eligible)

  useEffect(() => {
    if (!sessionReady) return
    if (!user || neverShow || meQuery.isFetched || meQuery.isError) markReady('benefit')
  }, [markReady, meQuery.isError, meQuery.isFetched, neverShow, sessionReady, user])

  useEffect(() => {
    setOpen('benefit', open)
  }, [open, setOpen])

  const close = () => {
    setClosed(true)
  }

  const hideForever = () => {
    localStorage.setItem(NEVER_SHOW_KEY, '1')
    setNeverShow(true)
    setClosed(true)
  }

  const goToPlan = () => {
    close()
    requestOpenPlanFromBenefit()
    router.push('/me')
  }

  return (
    <BenefitNoticeModal
      isOpen={open}
      months={months}
      onClose={close}
      onNeverShow={hideForever}
      onUseTicket={goToPlan}
    />
  )
}
