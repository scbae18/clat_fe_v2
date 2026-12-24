'use client'

import { Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Button from '@/components/common/Button'
import * as styles from '../../billing.css'

function CheckoutFail() {
  const params = useSearchParams()
  const router = useRouter()
  const message = params.get('message') || '결제가 취소됐어요. 다시 결제할 수 있어요.'
  return (
    <>
      <h1 className={styles.pageTitle}>결제를 마치지 못했어요</h1>
      <p className={styles.pageDesc}>{message}</p>
      <Button variant="primary" size="sm" onClick={() => router.push('/billing')}>
        요금제로 돌아가기
      </Button>
    </>
  )
}

export default function CheckoutFailPage() {
  return (
    <div className={styles.pageRoot}>
      <Suspense fallback={<p className={styles.pageDesc}>요금제 화면으로 돌아가는 중…</p>}>
        <CheckoutFail />
      </Suspense>
    </div>
  )
}
