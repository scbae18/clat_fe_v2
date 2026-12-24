'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { loadTossPayments, type TossPaymentsWidgets } from '@tosspayments/tosspayments-sdk'
import Button from '@/components/common/Button'
import BusinessInfo from '@/components/legal/BusinessInfo'
import { actionErrorMessage } from '@/lib/api/http'
import { isEnforcedBilling, moneyLabel } from '@/lib/billingView'
import { isOneTimeCheckout } from '@/lib/oneTimeCheckout'
import { billingService } from '@/services/billing'
import { useUserStore } from '@/stores/userStore'
import useToast from '@/hooks/useToast'
import { BILLING_PLAN_KEY, beginBillingCard, isCardCancel, withBillingProgress } from '@/lib/billingCard'
import * as styles from '../billing.css'

function CheckoutForm() {
  const params = useSearchParams()
  const router = useRouter()
  const queryClient = useQueryClient()
  const user = useUserStore((s) => s.user)
  const { error } = useToast()
  const [agreed, setAgreed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [widgetReady, setWidgetReady] = useState(false)
  const widgetsRef = useRef<TossPaymentsWidgets | null>(null)
  const planCode = params.get('plan') ?? ''
  const meQuery = useQuery({
    queryKey: ['billing', 'me'],
    queryFn: () => billingService.me(),
    refetchOnWindowFocus: false,
  })
  const plansQuery = useQuery({
    queryKey: ['billing', 'plans'],
    queryFn: () => billingService.plans(),
    enabled: isEnforcedBilling(meQuery.data),
    refetchOnWindowFocus: false,
    retry: false,
  })
  const me = meQuery.data
  const plan = plansQuery.data?.plans.find((row) => row.code === planCode)
  const oneTime = isEnforcedBilling(me) && isOneTimeCheckout(me)
  const freeMonthsFirst = Boolean(
    isEnforcedBilling(me) && (me.pending_benefit || me.saved_benefit_months > 0),
  )
  const canPay =
    isEnforcedBilling(me) &&
    Boolean(plan && plan.monthly_price > 0) &&
    me.status !== 'GRANT' &&
    me.status === 'FREE'

  useEffect(() => {
    if (!oneTime || !canPay || !agreed || !plan || freeMonthsFirst) return
    let cancelled = false
    const start = async () => {
      try {
        const order = await billingService.createOrder(plan.code)
        const clientKey = process.env.NEXT_PUBLIC_TOSS_PAYMENTS_ONETIME_CLIENT_KEY
        if (!clientKey) throw new Error('결제 키가 없습니다.')
        const toss = await loadTossPayments(clientKey)
        const widgets = toss.widgets({ customerKey: order.customer_key })
        await widgets.setAmount({ currency: 'KRW', value: order.amount })
        await widgets.renderPaymentMethods({ selector: '#clat-payment-method', variantKey: 'DEFAULT' })
        await widgets.renderAgreement({ selector: '#clat-payment-agreement', variantKey: 'AGREEMENT' })
        if (cancelled) return
        widgetsRef.current = widgets
        sessionStorage.setItem('clat.billing.orderId', order.order_id)
        sessionStorage.setItem('clat.billing.orderAmount', String(order.amount))
        setWidgetReady(true)
      } catch (err) {
        if (!cancelled) error(actionErrorMessage(err, '결제창을 열지 못했어요.'))
      }
    }
    void start()
    return () => {
      cancelled = true
      widgetsRef.current = null
      setWidgetReady(false)
    }
  }, [agreed, canPay, freeMonthsFirst, oneTime, plan])

  if (meQuery.isLoading || plansQuery.isLoading) {
    return <p className={styles.pageDesc}>결제 내용을 불러오는 중…</p>
  }
  if (!isEnforcedBilling(me) || !plan || plan.monthly_price <= 0) {
    return <p className={styles.pageDesc}>결제할 요금제가 없어요.</p>
  }
  if (me.status === 'GRANT') {
    return <p className={styles.pageDesc}>무료 적용 중에는 요금제를 바꿀 수 없어요.</p>
  }
  if (oneTime) {
    if (me.status === 'ACTIVE') {
      return <p className={styles.pageDesc}>이용 중에는 연장할 수 없어요.</p>
    }
    if (me.status !== 'FREE') {
      return <p className={styles.pageDesc}>지금은 결제할 수 없어요.</p>
    }
    if (freeMonthsFirst) {
      const startFree = async () => {
        if (!agreed) {
          error('결제 내용에 동의해 주세요.')
          return
        }
        setBusy(true)
        try {
          const result = await billingService.startOneTimeBenefit(plan.code)
          await queryClient.invalidateQueries({ queryKey: ['billing'] })
          router.replace('/billing')
          if (!result.enforced) return
        } catch (err) {
          error(actionErrorMessage(err, '요금제를 시작하지 못했어요.'))
        } finally {
          setBusy(false)
        }
      }
      return (
        <>
          <h1 className={styles.pageTitle}>{plan.name} 시작</h1>
          <p className={styles.pageDesc}>
            무료 개월이 적용되어 있어요. 시작하면 고른 요금제를 바로 쓰고, 그 개월은 청구되지 않습니다.
          </p>
          <section className={styles.card}>
            <label className={`${styles.sectionDesc} ${styles.agreeTouch}`}>
              <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} /> 위 내용을 확인했고 시작에 동의합니다.
            </label>
            <Button variant="primary" size="md" disabled={busy || !agreed} onClick={() => void startFree()}>
              시작하기
            </Button>
          </section>
        </>
      )
    }
    const payWidget = async () => {
      if (!agreed) {
        error('결제 내용에 동의해 주세요.')
        return
      }
      const widgets = widgetsRef.current
      if (!widgets) {
        error('결제창을 아직 준비하지 못했어요.')
        return
      }
      setBusy(true)
      try {
        const origin = window.location.origin
        await widgets.requestPayment({
          orderId: sessionStorage.getItem('clat.billing.orderId') ?? '',
          orderName: `클랫 ${plan.name} 1개월`,
          successUrl: `${origin}/billing/checkout/success`,
          failUrl: `${origin}/billing/checkout/fail`,
          customerEmail: user?.email || undefined,
          customerName: user?.name || undefined,
        })
      } catch (err) {
        if (!isCardCancel(err)) error(actionErrorMessage(err, '결제를 시작하지 못했어요.'))
      } finally {
        setBusy(false)
      }
    }
    return (
      <>
        <h1 className={styles.pageTitle}>{plan.name} 결제</h1>
        <p className={styles.pageDesc}>
          {`오늘 ${moneyLabel(plan.monthly_price)}이 결제되고, 한 달 동안 ${plan.name} 요금제를 씁니다. 기간이 끝나면 자동으로 결제되지 않고 무료 요금제로 바뀝니다.`}
        </p>
        <section className={styles.card}>
          <div>
            <h2 className={styles.sectionTitle}>오늘 결제</h2>
            <p className={styles.sectionDesc}>{`${plan.name} · 1개월 ${moneyLabel(plan.monthly_price)} · 부가세 포함`}</p>
            <p className={styles.sectionDesc}>다음 달 요금은 자동으로 빠지지 않습니다. 이어 쓰려면 기간이 끝나기 전에 다시 결제하면 됩니다.</p>
          </div>
          <div>
            <h2 className={styles.sectionTitle}>해지와 환불</h2>
            <p className={styles.sectionDesc}>
              결제가 되면 그때부터 유료 요금제를 이용할 수 있습니다. 기간이 끝나면 무료 요금제로 바뀝니다. 환불은 문의로 받습니다.
            </p>
          </div>
          <div>
            <h2 className={styles.sectionTitle}>사업자 정보</h2>
            <BusinessInfo tone="light" />
          </div>
          <label className={`${styles.sectionDesc} ${styles.agreeTouch}`}>
            <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} /> 위 내용을 확인했고 결제에 동의합니다.
          </label>
          {agreed ? (
            <>
              <div id="clat-payment-method" className={styles.widgetBox} />
              <div id="clat-payment-agreement" className={styles.widgetBox} />
            </>
          ) : null}
          <p className={styles.testNote}>
            테스트라 돈이 나가지 않아요. 국내 카드 번호 앞 6자리만 실제와 같으면 되고, 나머지는 아무 숫자예요. 휴대폰 인증번호는 000000이에요. 해외카드는 안 돼요.
          </p>
          <Button variant="primary" size="md" disabled={busy || !agreed || !widgetReady} onClick={() => void payWidget()}>
            결제하기
          </Button>
        </section>
      </>
    )
  }

  if (me.status !== 'FREE') {
    return <p className={styles.pageDesc}>이미 유료 요금제를 쓰고 있어요.</p>
  }

  const pay = async () => {
    if (!agreed) {
      error('결제 내용에 동의해 주세요.')
      return
    }
    if (!me.customer_key) {
      error('결제 정보를 만들지 못했어요. 화면을 다시 열어 주세요.')
      return
    }
    setBusy(true)
    try {
      sessionStorage.setItem(BILLING_PLAN_KEY, plan.code)
      if (!me.card) {
        await beginBillingCard({
          customerKey: me.customer_key,
          intent: 'subscribe',
          planCode: plan.code,
          planName: plan.name,
          email: user?.email,
          name: user?.name,
        })
        return
      }
      await withBillingProgress('결제하는 중…', () => billingService.subscribe(plan.code))
      sessionStorage.removeItem(BILLING_PLAN_KEY)
      await queryClient.invalidateQueries({ queryKey: ['billing'] })
      router.replace('/billing')
    } catch (err) {
      if (!isCardCancel(err)) error(actionErrorMessage(err, '결제를 시작하지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <h1 className={styles.pageTitle}>{plan.name} 결제</h1>
      <p className={styles.pageDesc}>
        {me.pending_benefit || me.saved_benefit_months > 0
          ? `대기 중인 무료 개월이 있어요. 결제하면 ${plan.name}을 바로 쓰고, 그 개월은 청구되지 않습니다. 무료 개월이 끝나는 날 오전 10시부터 매달 ${moneyLabel(plan.monthly_price)}이 결제됩니다.`
          : `오늘 ${moneyLabel(plan.monthly_price)}이 결제되고, 오늘이 매달 결제일이 됩니다.`}
      </p>
      <section className={styles.card}>
        <div>
          <h2 className={styles.sectionTitle}>오늘 결제</h2>
          <p className={styles.sectionDesc}>
            {me.pending_benefit || me.saved_benefit_months > 0
              ? `${plan.name} · 월 ${moneyLabel(plan.monthly_price)} · 오늘은 결제되지 않음`
              : `${plan.name} · 월 ${moneyLabel(plan.monthly_price)} · 부가세 포함`}
          </p>
          <p className={styles.sectionDesc}>
            {me.pending_benefit || me.saved_benefit_months > 0
              ? '혜택이 이어지는 달은 초과분도 청구하지 않습니다. 끝난 뒤부터 같은 날 오전 10시에 구독료와 초과분이 함께 결제됩니다.'
              : `다음 결제부터는 같은 날 오전 10시에 ${moneyLabel(plan.monthly_price)}이 결제됩니다.`}
          </p>
        </div>
        <div>
          <h2 className={styles.sectionTitle}>해지와 환불</h2>
          {me.pending_benefit || me.saved_benefit_months > 0 ? (
            <p className={styles.sectionDesc}>
              오늘은 결제되지 않습니다. 나중에 낸 결제는 결제일부터 7일 이내이고, 그 기간에 알림톡을 30통 이하로 보냈으면 전액을 돌려받을 수 있습니다. 자동 환불은 계정당 한 번이고, 같은 카드(카드사와 끝 4자리)로 30일 안에 환불한 적이 있으면 문의로 받습니다.
            </p>
          ) : (
            <>
              <p className={styles.sectionDesc}>
                해지하면 이번 결제 기간이 끝날 때까지 쓸 수 있고, 그다음 결제는 없습니다. 결제한 뒤 요금제 화면에서 해지할 수 있습니다.
              </p>
              <p className={styles.sectionDesc}>
                결제가 되면 그때부터 유료 요금제를 이용할 수 있고, 결제한 때와 이용할 수 있는 때는 같습니다. 결제일부터 7일 이내이고, 그 기간에 알림톡을 30통 이하로 보냈으면 전액을 돌려받을 수 있습니다. 자동 환불은 계정당 한 번이고, 같은 카드(카드사와 끝 4자리)로 30일 안에 환불한 적이 있으면 문의로 받습니다. 그 외에는 남은 기간을 씁니다.
              </p>
            </>
          )}
        </div>
        <div>
          <h2 className={styles.sectionTitle}>사업자 정보</h2>
          <BusinessInfo tone="light" />
        </div>
        <label className={`${styles.sectionDesc} ${styles.agreeTouch}`}>
          <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} /> 위 내용을 확인했고 결제에 동의합니다.
        </label>
        <Button variant="primary" size="md" disabled={busy || !agreed} onClick={() => void pay()}>
          {me.card ? '결제하기' : '카드 등록하고 결제'}
        </Button>
      </section>
    </>
  )
}

export default function CheckoutPage() {
  return (
    <div className={styles.pageRoot}>
      <Suspense fallback={<p className={styles.pageDesc}>결제 내용을 불러오는 중…</p>}>
        <CheckoutForm />
      </Suspense>
    </div>
  )
}
