'use client'

import { Suspense, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Button from '@/components/common/Button'
import { BILLING_CARD_SOURCE, BILLING_POPUP_KEY, takeBillingReturn } from '@/lib/billingCard'
import * as styles from '../../billing.css'

function CardFail() {
  const params = useSearchParams()
  const router = useRouter()
  const code = params.get('code')
  const raw = params.get('message')
  const message =
    code === 'INVALID_CARD_NUMBER'
      ? '카드 번호를 다시 확인해 주세요.'
      : code === 'NOT_SUPPORTED_CARD_TYPE'
        ? '이 카드는 등록할 수 없어요. 다른 카드로 다시 시도해 주세요.'
        : raw || '카드 등록이 취소됐어요. 다른 카드로 다시 할 수 있어요.'

  useEffect(() => {
    if (!window.opener) return
    window.opener.postMessage({ source: BILLING_CARD_SOURCE, ok: false, message }, window.location.origin)
    sessionStorage.removeItem(BILLING_POPUP_KEY)
    window.close()
  }, [message])

  return (
    <>
      <h1 className={styles.pageTitle}>카드를 등록하지 못했어요</h1>
      <p className={styles.pageDesc}>{message}</p>
      <Button variant="primary" size="sm" onClick={() => router.push(takeBillingReturn())}>
        돌아가기
      </Button>
    </>
  )
}

export default function CardFailPage() {
  return (
    <div className={styles.pageRoot}>
      <Suspense fallback={<p className={styles.pageDesc}>요금제 화면으로 돌아가는 중…</p>}>
        <CardFail />
      </Suspense>
    </div>
  )
}
