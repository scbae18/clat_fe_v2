'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import { requestOpenPlanFromBenefit } from '@/lib/billingCard'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import Text from '@/components/common/Text'
import { actionsStyle, contentStyle, titleStyle } from '@/components/common/ConfirmModal/ConfirmModal.css'
import { useTutorial } from '@/features/tutorial/TutorialProvider'
import { isEnforcedBilling } from '@/lib/billingView'
import { billingService } from '@/services/billing'
import { useUserStore } from '@/stores/userStore'

const DISMISS_KEY = 'clat.billing.benefitCardDismissed'

export default function BenefitNoticeHost() {
  const user = useUserStore((state) => state.user)
  const hold = useTutorial().holdWhatsNew
  const router = useRouter()
  const [dismissed, setDismissed] = useState(false)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setDismissed(sessionStorage.getItem(DISMISS_KEY) === '1')
    setReady(true)
  }, [])
  const meQuery = useQuery({
    queryKey: ['billing', 'me'],
    queryFn: () => billingService.me(),
    enabled: Boolean(user) && !hold,
    refetchOnWindowFocus: false,
  })
  const me = isEnforcedBilling(meQuery.data) ? meQuery.data : null
  const months = me?.pending_benefit?.months ?? 0
  const open = Boolean(ready && user && !hold && !dismissed && me && months > 0 && !me.card)

  const close = () => {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setDismissed(true)
  }

  const goToPlan = () => {
    close()
    requestOpenPlanFromBenefit()
    router.push('/me')
  }

  return (
    <Modal isOpen={open} onClose={close} size="sm">
      <div className={contentStyle}>
        <Text variant="headingMd" as="h2" className={titleStyle}>
          무료 {months}개월을 드려요
        </Text>
        <Text variant="bodyLg" color="gray500">
          카드를 등록해야 무료로 쓸 수 있어요. 등록한 뒤 요금제를 고르면 그 개월 동안 요금이 나가지 않아요.
        </Text>
      </div>
      <div className={actionsStyle}>
        <Button variant="primary" size="md" fullWidth onClick={goToPlan}>
          카드 등록하기
        </Button>
      </div>
    </Modal>
  )
}
