'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import Button from '@/components/common/Button'
import { apiErrorMessage } from '@/lib/api/http'
import { billingService } from '@/services/billing'
import * as styles from '../../billing.css'

const confirms = new Map<string, Promise<void>>()

function confirmOnce(paymentKey: string, orderId: string, amount: number) {
  const existing = confirms.get(orderId)
  if (existing) return existing
  const job = billingService.confirmOrder(paymentKey, orderId, amount).then(() => undefined)
  confirms.set(orderId, job)
  return job
}

function CheckoutSuccess() {
  const params = useSearchParams()
  const router = useRouter()
  const queryClient = useQueryClient()
  const [message, setMessage] = useState('결제를 확인하는 중…')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const paymentKey = params.get('paymentKey')
    const orderId = params.get('orderId')
    const amount = Number(params.get('amount'))
    if (!paymentKey || !orderId || !Number.isInteger(amount) || amount <= 0) {
      setFailed(true)
      setMessage('결제 정보가 없어요.')
      return
    }
    void confirmOnce(paymentKey, orderId, amount)
      .then(async () => {
        sessionStorage.removeItem('clat.billing.orderId')
        sessionStorage.removeItem('clat.billing.orderAmount')
        await queryClient.invalidateQueries({ queryKey: ['billing'] })
        router.replace('/billing')
      })
      .catch((err: unknown) => {
        setFailed(true)
        setMessage(apiErrorMessage(err, '결제를 마치지 못했어요.'))
      })
  }, [params, queryClient, router])

  return (
    <>
      <h1 className={styles.pageTitle}>{failed ? '결제를 마치지 못했어요' : '결제 확인'}</h1>
      <p className={styles.pageDesc}>{message}</p>
      {failed ? (
        <Button variant="primary" size="sm" onClick={() => router.push('/billing')}>
          요금제로 돌아가기
        </Button>
      ) : null}
    </>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <div className={styles.pageRoot}>
      <Suspense fallback={<p className={styles.pageDesc}>결제를 확인하는 중…</p>}>
        <CheckoutSuccess />
      </Suspense>
    </div>
  )
}
