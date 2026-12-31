'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import Text from '@/components/common/Text'
import { MobileDialog } from '@/components/mobile/MobileUi'
import { isEnforcedBilling } from '@/lib/billingView'
import { billingService } from '@/services/billing'
import * as styles from './HomeBillingModals.css'

type HomeBanner = 'PAST_DUE_EXPIRED' | 'CARD_REREGISTER' | 'WITHDRAWAL_CARD'

const ORDER: HomeBanner[] = ['PAST_DUE_EXPIRED', 'CARD_REREGISTER', 'WITHDRAWAL_CARD']

const COPY: Record<HomeBanner, { title: string; body: string; action: string; href: string }> = {
  PAST_DUE_EXPIRED: {
    title: '무료 요금제로 바뀌었어요',
    body: '결제가 되지 않아 무료 요금제로 바뀌었어요. 한도를 넘는 학생은 잠겨 있어요.',
    action: '요금제 보기',
    href: '/me',
  },
  CARD_REREGISTER: {
    title: '카드를 다시 등록해 주세요',
    body: '등록된 카드를 읽지 못했어요. 카드를 다시 등록하면 결제를 이어갈 수 있어요.',
    action: '카드 다시 등록',
    href: '/me',
  },
  WITHDRAWAL_CARD: {
    title: '카드를 다시 등록해 주세요',
    body: '탈퇴를 취소해도 카드는 돌아오지 않아요. 유료 요금제를 이어가려면 카드를 다시 등록해 주세요.',
    action: '카드 다시 등록',
    href: '/me',
  },
}

function dismissKey(type: HomeBanner): string {
  return `clat.billing.home.${type}`
}

export default function HomeBillingModals({ phone = false }: { phone?: boolean }) {
  const router = useRouter()
  const meQuery = useQuery({
    queryKey: ['billing', 'me'],
    queryFn: () => billingService.me(),
    refetchOnWindowFocus: false,
    retry: false,
  })
  const [open, setOpen] = useState<HomeBanner | null>(null)

  useEffect(() => {
    const me = meQuery.data
    if (!isEnforcedBilling(me)) return
    if (me.banners.some((banner) => banner.type === 'PAYMENT_FAILED')) return
    const next = ORDER.find(
      (type) => me.banners.some((banner) => banner.type === type) && sessionStorage.getItem(dismissKey(type)) !== '1',
    )
    setOpen(next ?? null)
  }, [meQuery.data])

  const close = () => {
    if (open) sessionStorage.setItem(dismissKey(open), '1')
    setOpen(null)
  }

  const copy = open ? COPY[open] : null

  if (phone) {
    return (
      <MobileDialog
        open={copy != null}
        onClose={close}
        onConfirm={() => {
          close()
          if (copy) router.push(copy.href)
        }}
        title={copy?.title ?? ''}
        description={copy?.body ?? ''}
        confirmLabel={copy?.action ?? ''}
        cancelLabel="닫기"
      />
    )
  }

  return (
    <Modal isOpen={copy != null} onClose={close} size="sm">
      {copy ? (
        <div className={styles.body}>
          <Text variant="headingMd" as="h2">{copy.title}</Text>
          <p className={styles.text}>{copy.body}</p>
          <div className={styles.actions}>
            <Button
              type="button"
              size="form"
              className={styles.actionButton}
              onClick={() => {
                close()
                router.push(copy.href)
              }}
            >
              {copy.action}
            </Button>
            <Button type="button" size="form" variant="ghost" className={styles.actionButton} onClick={close}>닫기</Button>
          </div>
        </div>
      ) : null}
    </Modal>
  )
}
