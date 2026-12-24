'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query'
import { loadTossPayments } from '@tosspayments/tosspayments-sdk'
import { BILLING_PLAN_KEY, beginBillingCard, isCardCancel, withBillingProgress } from '@/lib/billingCard'
import Button from '@/components/common/Button'
import ConfirmModal from '@/components/common/ConfirmModal/ConfirmModal'
import Input from '@/components/common/Input'
import Text from '@/components/common/Text'
import PlanCompare from '@/components/billing/PlanCompare'
import BusinessInfo from '@/components/legal/BusinessInfo'
import { actionErrorMessage, apiErrorMessage } from '@/lib/api/http'
import { isEnforcedBilling, kstHourLabel, moneyLabel, overageEnableCopy, resetDayLabel } from '@/lib/billingView'
import { isOneTimeCheckout } from '@/lib/oneTimeCheckout'
import { httpsUrlOrNull } from '@/lib/safeHttpsUrl'
import { billingService, type BillingInvoice, type PlanPreview } from '@/services/billing'
import { useUserStore } from '@/stores/userStore'
import useToast from '@/hooks/useToast'
import * as styles from './billing.css'

export default function BillingPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const { success, error } = useToast()
  const [confirmOn, setConfirmOn] = useState(false)
  const [busy, setBusy] = useState(false)
  const [planAction, setPlanAction] = useState<
    | { kind: 'change'; preview: PlanPreview }
    | { kind: 'cancel' }
    | { kind: 'undo-cancel' }
    | { kind: 'undo-down' }
    | null
  >(null)
  const [refundRow, setRefundRow] = useState<BillingInvoice | null>(null)
  const [payPanel, setPayPanel] = useState<
    | { mode: 'subscribe'; code: string }
    | { mode: 'upgrade'; preview: Extract<PlanPreview, { direction: 'UP' }> }
    | null
  >(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [benefitCode, setBenefitCode] = useState('')
  const [testPayOpen, setTestPayOpen] = useState(false)
  const user = useUserStore((state) => state.user)
  const meQuery = useQuery({
    queryKey: ['billing', 'me'],
    queryFn: () => billingService.me(),
    refetchOnWindowFocus: false,
  })
  const invoicesQuery = useInfiniteQuery({
    queryKey: ['billing', 'invoices'],
    queryFn: ({ pageParam }) => billingService.invoices(pageParam),
    initialPageParam: undefined as number | undefined,
    getNextPageParam: (last) => last.next_cursor ?? undefined,
    enabled: isEnforcedBilling(meQuery.data),
    refetchOnWindowFocus: false,
    refetchInterval: (query) =>
      query.state.data?.pages.some((page) => page.invoices.some((row) => row.status === 'PENDING')) ? 4000 : false,
  })
  const plansQuery = useQuery({
    queryKey: ['billing', 'plans'],
    queryFn: () => billingService.plans(),
    enabled: isEnforcedBilling(meQuery.data),
    refetchOnWindowFocus: false,
    retry: false,
  })

  if (meQuery.isLoading) {
    return (
      <div className={styles.pageRoot}>
        <h1 className={styles.pageTitle}>요금제</h1>
        <p className={styles.pageDesc}>요금제를 불러오는 중…</p>
      </div>
    )
  }
  if (meQuery.isError) {
    return (
      <div className={styles.pageRoot}>
        <h1 className={styles.pageTitle}>요금제</h1>
        <p className={styles.pageDesc}>{apiErrorMessage(meQuery.error, '요금제를 불러오지 못했어요.')}</p>
      </div>
    )
  }
  const me = meQuery.data
  if (!isEnforcedBilling(me)) {
    return (
      <div className={styles.pageRoot}>
        <h1 className={styles.pageTitle}>요금제</h1>
        <p className={styles.pageDesc}>아직 이 계정에는 요금제 한도가 적용되지 않았어요.</p>
      </div>
    )
  }

  const studentLimit = me.students.limit
  const studentWidth = studentLimit ? Math.min(100, (me.students.count / studentLimit) * 100) : 8
  const included = me.messages.included
  const messageWidth =
    included && included > 0 ? Math.min(100, ((me.messages.used + me.messages.reserved) / included) * 100) : 8

  const toggle = async (enabled: boolean) => {
    setBusy(true)
    try {
      await billingService.setOverage(enabled, enabled ? true : undefined)
      await queryClient.invalidateQueries({ queryKey: ['billing', 'me'] })
      success(enabled ? '초과 사용을 켰어요.' : '초과 사용을 껐어요.')
    } catch (err) {
      error(apiErrorMessage(err, '초과 사용을 바꾸지 못했어요.'))
    } finally {
      setBusy(false)
      setConfirmOn(false)
    }
  }

  const openPlanChange = async (planCode: string) => {
    setBusy(true)
    try {
      const preview = await billingService.previewPlanChange(planCode)
      if (preview.direction === 'UP') {
        setPlanAction(null)
        setPayPanel({ mode: 'upgrade', preview })
        setDetailsOpen(false)
        setAgreed(false)
        return
      }
      setPayPanel(null)
      setPlanAction({ kind: 'change', preview })
    } catch (err) {
      error(apiErrorMessage(err, '요금제 변경을 확인하지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

  const confirmPlanAction = async () => {
    if (!planAction) return
    setBusy(true)
    try {
      if (planAction.kind === 'change') {
        const hadCancel = Boolean(me.billing?.cancel_at_period_end)
        await billingService.changePlan(planAction.preview.plan_code)
        success(
          planAction.preview.direction === 'UP'
            ? `${planAction.preview.plan_name} 요금제로 바꿨어요.`
            : hadCancel
              ? `${planAction.preview.plan_name} 요금제로 바꾸는 날을 예약했어요. 해지 예약은 취소됐어요.`
              : `${planAction.preview.plan_name} 요금제로 바꾸는 날을 예약했어요.`,
        )
      } else if (planAction.kind === 'cancel') {
        await billingService.scheduleCancel()
        success(me.status === 'PAST_DUE' ? '무료로 바꿨어요.' : '이번 결제 기간이 끝나면 무료로 돌아가요.')
      } else if (planAction.kind === 'undo-cancel') {
        await billingService.undoCancel()
        success('해지 예약을 취소했어요.')
      } else {
        await billingService.cancelPlanChange()
        success('요금제 내리기 예약을 취소했어요.')
      }
      await queryClient.invalidateQueries({ queryKey: ['billing'] })
      setPlanAction(null)
    } catch (err) {
      error(apiErrorMessage(err, '요금제를 바꾸지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

  const openSubscribe = (planCode: string) => {
    if (isEnforcedBilling(meQuery.data) && isOneTimeCheckout(meQuery.data)) {
      router.push(`/billing/checkout?plan=${planCode}`)
      return
    }
    if (payPanel?.mode === 'subscribe' && payPanel.code === planCode) {
      setPayPanel(null)
      return
    }
    setPlanAction(null)
    setPayPanel({ mode: 'subscribe', code: planCode })
    setDetailsOpen(false)
    setAgreed(false)
  }

  const pay = async () => {
    if (!payPanel || !isEnforcedBilling(me)) return
    if (!agreed) {
      error('결제 내용에 동의해 주세요.')
      return
    }
    setBusy(true)
    try {
      if (payPanel.mode === 'upgrade') {
        await withBillingProgress('요금제를 바꾸는 중…', () => billingService.changePlan(payPanel.preview.plan_code))
        success(`${payPanel.preview.plan_name} 요금제로 바꿨어요.`)
        setPayPanel(null)
        await queryClient.invalidateQueries({ queryKey: ['billing'] })
        return
      }
      const plan = plansQuery.data?.plans.find((row) => row.code === payPanel.code)
      if (!plan || !me.customer_key) {
        error('결제 정보를 만들지 못했어요. 화면을 다시 열어 주세요.')
        return
      }
      const typedCode = benefitCode.trim()
      if (typedCode) {
        await billingService.redeemBenefit(typedCode, plan.code)
      }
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
      const result = await withBillingProgress('결제하는 중…', () => billingService.subscribe(plan.code))
      sessionStorage.removeItem(BILLING_PLAN_KEY)
      success(
        result.enforced && result.billing?.no_charge_until
          ? `${plan.name} 요금제를 시작했어요. 혜택 기간이 끝난 뒤 결제돼요.`
          : `${plan.name} 요금제로 결제했어요.`,
      )
      setPayPanel(null)
      await queryClient.invalidateQueries({ queryKey: ['billing'] })
    } catch (err) {
      if (!isCardCancel(err)) error(actionErrorMessage(err, '결제를 시작하지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

  const retryPayment = async () => {
    setBusy(true)
    try {
      await withBillingProgress('결제하는 중…', () => billingService.retryPastDue())
      success('결제됐어요. 오늘이 새 결제일이에요.')
      await queryClient.invalidateQueries({ queryKey: ['billing'] })
    } catch (err) {
      error(apiErrorMessage(err, '다시 결제하지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

  const changeCard = async () => {
    if (!me.customer_key) {
      error('결제 정보를 만들지 못했어요. 화면을 다시 열어 주세요.')
      return
    }
    try {
      await beginBillingCard({
        customerKey: me.customer_key,
        intent: me.status === 'PAST_DUE' ? 'past_due' : 'change',
        email: user?.email,
        name: user?.name,
      })
    } catch (err) {
      if (!isCardCancel(err)) error(actionErrorMessage(err, '카드를 바꾸지 못했어요.'))
    }
  }

  const payTest = async () => {
    setTestPayOpen(false)
    setBusy(true)
    try {
      const clientKey = process.env.NEXT_PUBLIC_TOSS_PAYMENTS_ONETIME_CLIENT_KEY
      if (!clientKey) {
        error('결제 키가 없습니다.')
        return
      }
      const order = await billingService.createTestOrder()
      sessionStorage.setItem('clat.billing.orderId', order.order_id)
      sessionStorage.setItem('clat.billing.orderAmount', String(order.amount))
      const toss = await loadTossPayments(clientKey)
      const widgets = toss.widgets({ customerKey: order.customer_key })
      await widgets.setAmount({ currency: 'KRW', value: order.amount })
      const origin = window.location.origin
      const paymentWindow = await widgets.renderPaymentWindow({
        orderName: order.order_name,
        variantKey: { paymentMethod: 'DEFAULT', agreement: 'AGREEMENT' },
      })
      await new Promise<void>((resolve, reject) => {
        paymentWindow.on('cancel', async () => {
          await paymentWindow.destroy()
          resolve()
        })
        paymentWindow.on('paymentRequest', async () => {
          try {
            await widgets.requestPayment({
              orderId: order.order_id,
              orderName: order.order_name,
              successUrl: `${origin}/billing/checkout/success`,
              failUrl: `${origin}/billing/checkout/fail`,
              customerEmail: user?.email || undefined,
              customerName: user?.name || undefined,
            })
            resolve()
          } catch (err) {
            reject(err)
          }
        })
      })
    } catch (err) {
      error(actionErrorMessage(err, '결제를 시작하지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

  const selectedPlan =
    payPanel?.mode === 'subscribe'
      ? plansQuery.data?.plans.find((plan) => plan.code === payPanel.code) ?? null
      : null
  const pendingMatches = Boolean(selectedPlan && me.pending_benefit)
  const benefitHoldsBilling = Boolean(
    me.billing?.no_charge_until &&
      me.billing.next_billing_at < me.billing.no_charge_until,
  )
  const inFreePeriod = Boolean(
    me.status === 'ACTIVE' &&
      me.billing?.no_charge_until &&
      Date.parse(me.billing.no_charge_until) > Date.now(),
  )
  const oneTime = isOneTimeCheckout(me)
  const invoiceRows = invoicesQuery.data?.pages.flatMap((page) => page.invoices) ?? []
  const pendingPayment = invoiceRows.some((row) => row.status === 'PENDING')
  const savedPlan = me.saved_benefit_plan
  const freeMonthsFirst = Boolean(
    benefitCode.trim() ||
      pendingMatches ||
      (selectedPlan && me.saved_benefit_months > 0 && (!savedPlan || savedPlan.code === selectedPlan.code)),
  )
  const lockedBenefitPlan = Boolean(
    selectedPlan &&
      !benefitCode.trim() &&
      !me.pending_benefit &&
      me.saved_benefit_months > 0 &&
      savedPlan &&
      savedPlan.code !== selectedPlan.code,
  )
  const todayCharge = payPanel?.mode === 'upgrade'
    ? payPanel.preview.charge_amount
    : lockedBenefitPlan || freeMonthsFirst
      ? 0
      : (selectedPlan?.monthly_price ?? 0) + me.carried_overage_amount
  const monthlyAfter = lockedBenefitPlan
    ? (savedPlan?.monthly_price ?? 0)
    : payPanel?.mode === 'upgrade'
      ? payPanel.preview.new_monthly_price
      : (selectedPlan?.monthly_price ?? 0)
  const consentText = payPanel?.mode === 'upgrade'
    ? todayCharge === 0
      ? `오늘은 결제되지 않고 바로 바뀝니다. 다음 결제일부터 월 ${moneyLabel(monthlyAfter)}이 결제되는 것에 동의합니다.`
      : `오늘 ${moneyLabel(todayCharge)}이 결제되고 그때부터 바꾼 요금제를 이용할 수 있으며, 다음 결제일부터 월 ${moneyLabel(monthlyAfter)}이 결제되는 것에 동의합니다.`
    : todayCharge === 0
      ? `지금은 결제되지 않고 고른 요금제를 바로 이용합니다. 무료 개월이 끝나는 날 오전 10시부터 매달 그 날 ${moneyLabel(monthlyAfter)}이 자동 결제됩니다. 혜택이 이어지는 달은 초과분도 청구하지 않고, 끝난 뒤에는 초과 알림톡이 구독료와 함께 결제되는 것에 동의합니다.`
      : `오늘 ${moneyLabel(todayCharge)}이 결제되고 그때부터 유료 요금제를 이용할 수 있으며, 이후 매달 이 날 오전 10시에 ${moneyLabel(monthlyAfter)}이 자동 결제되는 것에 동의합니다.`
  const nextExtra = (me.billing?.next_overage_amount ?? 0) + (me.billing?.next_carried_amount ?? 0)
  const nextMixed = Boolean(me.billing && me.billing.next_plan_amount > 0 && nextExtra > 0)
  const upgradePending = invoiceRows.some((row) => row.kind === 'UPGRADE' && row.status === 'PENDING')
  const startCancel = () => {
    if (upgradePending) {
      error('요금제 올리기 결과를 확인하는 중이에요. 확인된 뒤에 해지할 수 있어요.')
      return
    }
    setPlanAction({ kind: 'cancel' })
  }
  const planCopy = planActionCopy(
    planAction,
    me.billing?.next_billing_at ?? null,
    me.status,
    benefitHoldsBilling,
    Boolean(me.billing?.cancel_at_period_end),
  )

  const removePendingBenefit = async () => {
    setBusy(true)
    try {
      await billingService.clearBenefit()
      success('대기 중인 혜택 코드를 뺐어요.')
      await queryClient.invalidateQueries({ queryKey: ['billing'] })
    } catch (err) {
      error(apiErrorMessage(err, '혜택 코드를 빼지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={styles.pageRoot}>
      <h1 className={styles.pageTitle}>요금제</h1>
      <p className={styles.pageDesc}>
        {oneTime
          ? '사용량과 다섯 요금제를 한눈에 볼 수 있어요. 한 달을 결제하면 그 기간만 쓰고, 끝나면 무료 요금제로 바뀝니다.'
          : `사용량과 다섯 요금제를 한눈에 볼 수 있어요. 더 높은 요금제는 남은 기간만큼 바로 결제되고, ${
              me.billing_cycle === 'YEAR'
                ? '연간에서 내리거나 해지하면 다음 연 결제일까지예요.'
                : '내리기와 해지는 다음 결제일부터예요.'
            }`}
      </p>

      <div className={styles.cardStack}>
        <section className={styles.card}>
          <div className={styles.titleRow}>
            <h2 className={styles.sectionTitle}>{me.plan.name}</h2>
            <span
              className={
                me.status === 'PAST_DUE'
                  ? `${styles.statusChip} ${styles.statusChipWarn}`
                  : me.status === 'GRANT' || me.plan.monthly_price === 0
                    ? `${styles.statusChip} ${styles.statusChipMuted}`
                    : styles.statusChip
              }
            >
              {me.status === 'PAST_DUE' ? '결제 대기' : me.status === 'GRANT' ? '무료 적용' : me.plan.monthly_price > 0 ? '이용 중' : '무료'}
            </span>
          </div>
          <p className={styles.sectionDesc}>
            {me.status === 'PAST_DUE'
              ? '결제가 되지 않아 알림톡과 새 학생 등록만 무료 한도예요.'
              : me.status === 'GRANT'
              ? `무료 적용 · ${me.grant?.ends_at ? `${resetDayLabel(me.grant.ends_at)}까지` : ''}`
              : me.plan.monthly_price > 0
                ? `월 ${moneyLabel(me.plan.monthly_price)} · 부가세 포함`
                : '무료'}
          </p>
          <div className={styles.usageGrid}>
            <div className={styles.meter}>
              <Text variant="bodyMd" color="gray700">
                학생 {me.students.count}
                {studentLimit == null ? '명' : ` / ${studentLimit}명`}
              </Text>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: `${studentWidth}%` }} />
              </div>
            </div>
            <div className={styles.meter}>
              <Text variant="bodyMd" color="gray700">
                알림톡 {me.messages.used}통
                {included == null ? '' : ` / ${included.toLocaleString('ko-KR')}통`}
                {me.messages.reserved > 0 ? ` · 보내는 중 ${me.messages.reserved}통` : ''}
              </Text>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ width: `${messageWidth}%` }} />
              </div>
            </div>
          </div>
          <Text variant="bodyMd" color="gray500">
            {resetDayLabel(me.messages.resets_at)}에 다시 채워져요.
          </Text>
        </section>

        <section className={styles.card}>
          <h2 className={styles.sectionTitle}>결제</h2>
          <div className={styles.factGrid}>
            <div>
              <p className={styles.factLabel}>{oneTime ? '결제 방식' : '결제 카드'}</p>
              <p className={styles.factValue}>
                {oneTime
                  ? '일반결제 · 1개월'
                  : me.card
                    ? `${me.card.company} ${me.card.last4}`
                    : '등록된 카드가 없어요.'}
              </p>
              {me.banners.some((banner) => banner.type === 'WITHDRAWAL_CARD') ? (
                <p className={styles.sectionDesc}>
                  탈퇴를 취소해도 카드는 돌아오지 않아요. 유료 요금제를 이어가려면 카드를 다시 등록해 주세요.
                </p>
              ) : null}
            </div>
            <div>
              <p className={styles.factLabel}>{oneTime ? '이용 종료' : '다음 결제'}</p>
              <p className={styles.factValue}>
                {oneTime
                  ? me.billing
                    ? `${resetDayLabel(me.billing.next_billing_at)} · 이후 자동 결제 없음`
                    : '예정된 이용 기간이 없어요.'
                  : me.billing
                    ? benefitHoldsBilling
                      ? `${resetDayLabel(me.billing.no_charge_until ?? me.billing.next_billing_at)}까지 청구 없음`
                      : `${resetDayLabel(me.billing.next_billing_at)} · ${moneyLabel(me.billing.next_amount)}${nextMixed ? ` · 구독료 ${moneyLabel(me.billing.next_plan_amount)} + 초과 ${moneyLabel(nextExtra)}` : ''}`
                    : me.status === 'PAST_DUE'
                      ? ''
                      : '예정된 결제가 없어요.'}
              </p>
            </div>
          </div>
          {!oneTime && (me.billing?.cancel_at_period_end || me.saved_benefit_months > 0 || me.billing?.pending_plan_code) ? (
            <div className={styles.chipRow}>
              {me.billing?.cancel_at_period_end ? <span className={styles.infoChip}>해지 예약</span> : null}
              {me.saved_benefit_months > 0 ? (
                <span className={styles.infoChip}>다시 결제하면 무료 {me.saved_benefit_months}개월이 먼저 이어져요</span>
              ) : null}
              {me.billing?.pending_plan_code ? (
                <span className={styles.infoChip}>
                  다음 결제일부터 {plansQuery.data?.plans.find((plan) => plan.code === me.billing?.pending_plan_code)?.name ?? '낮은 요금제'}
                </span>
              ) : null}
            </div>
          ) : null}
          {me.status === 'ACTIVE' && oneTime ? (
            <div className={styles.noticeActions}>
              <Button type="button" size="sm" variant="primary" disabled>
                같은 요금제 연장
              </Button>
            </div>
          ) : null}
          {me.status === 'ACTIVE' && !oneTime ? (
            <div className={styles.noticeActions}>
              {me.customer_key ? (
                <Button type="button" size="sm" variant="secondary" disabled={busy} onClick={() => void changeCard()}>
                  {inFreePeriod && !me.card ? '카드 등록' : '카드 바꾸기'}
                </Button>
              ) : null}
              {me.billing?.pending_plan_code ? (
                <Button size="sm" variant="secondary" disabled={busy} onClick={() => setPlanAction({ kind: 'undo-down' })}>
                  내리기 취소
                </Button>
              ) : null}
              {me.billing?.cancel_at_period_end ? (
                <Button size="sm" variant="secondary" disabled={busy} onClick={() => setPlanAction({ kind: 'undo-cancel' })}>
                  해지 취소
                </Button>
              ) : inFreePeriod ? null : (
                <Button size="sm" variant="danger" disabled={busy} onClick={startCancel}>
                  해지하기
                </Button>
              )}
            </div>
          ) : null}
          {inFreePeriod ? (
            <>
              <p className={styles.sectionDesc}>무료 기간에는 해지할 수 없어요.</p>
              {me.card ? null : (
                <p className={styles.sectionDesc}>무료 기간에도 카드는 한 장 등록되어 있어야 해요.</p>
              )}
            </>
          ) : null}
          {me.status === 'FREE' && !oneTime && me.card && me.customer_key ? (
            <div className={styles.noticeActions}>
              <Button type="button" size="sm" variant="secondary" disabled={busy} onClick={() => void changeCard()}>
                카드 바꾸기
              </Button>
              <Button
                type="button"
                size="sm"
                variant="danger"
                disabled={busy}
                onClick={() => {
                  if (!window.confirm('등록된 카드를 지울까요? 지우면 결제되지 않아요.')) return
                  setBusy(true)
                  void billingService
                    .deleteCard()
                    .then(async () => {
                      success('카드를 지웠어요.')
                      await queryClient.invalidateQueries({ queryKey: ['billing'] })
                    })
                    .catch((err: unknown) => {
                      error(apiErrorMessage(err, '카드를 지우지 못했어요.'))
                    })
                    .finally(() => setBusy(false))
                }}
              >
                카드 지우기
              </Button>
            </div>
          ) : null}
          {pendingPayment ? (
            <p className={styles.sectionDesc}>결제 결과를 확인하고 있어요. 다시 누르지 않아도 돼요.</p>
          ) : null}
          <InvoiceList
            rows={invoiceRows}
            hasMore={invoicesQuery.hasNextPage}
            loadingMore={invoicesQuery.isFetchingNextPage}
            onMore={() => void invoicesQuery.fetchNextPage()}
            onRefund={setRefundRow}
          />
          {me.status === 'PAST_DUE' && !oneTime ? (
            <div className={styles.warn}>
              <p className={styles.sectionDesc}>
                {me.past_due
                  ? me.past_due.carried_amount > 0
                    ? `결제할 금액은 ${moneyLabel(me.past_due.amount)}이에요. 구독료 ${moneyLabel(me.past_due.plan_amount)} + 지난 초과 사용 ${moneyLabel(me.past_due.carried_amount)}.`
                    : `결제할 금액은 ${moneyLabel(me.past_due.amount)}이에요.`
                  : '결제가 되지 않았어요.'}
              </p>
              {me.past_due?.failure_message ? (
                <p className={styles.sectionDesc}>거절 사유: {me.past_due.failure_message}</p>
              ) : null}
              <p className={styles.sectionDesc}>
                {me.past_due?.next_attempt_at
                  ? `다음 자동 결제는 ${kstHourLabel(me.past_due.next_attempt_at)}예요. 그때를 기다리지 않고 지금 다시 결제할 수도 있어요.`
                  : me.past_due_until
                    ? `${resetDayLabel(me.past_due_until)}까지 결제되지 않으면 무료로 바뀌어요.`
                    : '지금 다시 결제할 수 있어요.'}
              </p>
              <p className={styles.sectionDesc}>
                결제가 되지 않았어요. 결제될 때까지 알림톡은 월 30통, 새 학생은 10명까지예요.
                {me.past_due_until
                  ? ` ${resetDayLabel(me.past_due_until)}까지 결제되지 않으면 무료로 바뀌고, 그때 한도를 넘는 학생이 잠겨요.`
                  : ''}
              </p>
              <div className={styles.noticeActions}>
                <Button type="button" size="sm" disabled={busy || !me.card} onClick={() => void retryPayment()}>
                  다시 결제
                </Button>
                <Button type="button" size="sm" variant="secondary" disabled={busy} onClick={() => void changeCard()}>
                  카드 바꾸기
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="danger"
                  disabled={busy}
                  onClick={startCancel}
                >
                  해지하기
                </Button>
              </div>
            </div>
          ) : null}
        </section>

        <section className={styles.card}>
          <div className={styles.sectionHead}>
            <div>
              <h2 className={styles.sectionTitle}>초과 사용</h2>
              <p className={styles.sectionDesc}>
                {oneTime
                  ? '포함 통수에 닿으면 발송이 멈춰요.'
                  : me.status === 'GRANT' || inFreePeriod
                    ? '무료 기간에는 요금이 없고 한 달 500통까지예요.'
                    : me.billing_cycle === 'YEAR'
                      ? '통당 20원, 한 달 최대 1만 원. 매달 기준일에 결제되고, 연 요금 내는 날이면 연 요금과 함께 결제돼요.'
                      : '통당 20원, 한 달 최대 1만 원. 다음 결제일에 구독료와 함께 결제돼요.'}
              </p>
              {me.messages.overage_used > 0 && me.status !== 'FREE' ? (
                <p className={styles.sectionDesc}>
                  {me.status === 'GRANT' || inFreePeriod || !me.messages.overage_billable
                    ? `이번 기간 초과 ${me.messages.overage_used}통`
                    : `이번 기간 초과 ${me.messages.overage_used}통 · ${moneyLabel(me.billing?.next_overage_amount || me.messages.overage_used * 20)}`}
                </p>
              ) : null}
            </div>
            {me.messages.overage_available ? (
              <Button
                variant={me.messages.overage_enabled ? 'danger' : 'primary'}
                size="sm"
                disabled={busy}
                onClick={() => (me.messages.overage_enabled ? void toggle(false) : setConfirmOn(true))}
              >
                {me.messages.overage_enabled ? '끄기' : '켜기'}
              </Button>
            ) : (
              <Text variant="bodyMd" color="gray500">
                지금은 켤 수 없어요.
              </Text>
            )}
          </div>
        </section>

        <section className={styles.card}>
          <div>
            <h2 className={styles.sectionTitle}>요금제 비교</h2>
            <p className={styles.sectionDesc}>
              {oneTime
                ? '금액은 부가세 포함입니다. 한 달을 결제하면 그 기간만 쓰고, 끝나면 무료 요금제로 바뀝니다.'
                : '금액은 부가세 포함입니다. 초과 사용은 통당 20원, 한 달 최대 500통(1만 원)이고 자동으로 다음 달에 이어집니다.'}
            </p>
          </div>
          {plansQuery.isLoading ? <Text variant="bodyMd" color="gray500">요금제를 불러오는 중…</Text> : null}
          {plansQuery.isError ? (
            <Text variant="bodyMd" color="gray500">
              {apiErrorMessage(plansQuery.error, '요금제를 불러오지 못했어요.')}
            </Text>
          ) : null}
          {plansQuery.data ? (
            <PlanCompare
              plans={plansQuery.data.plans}
              currentCode={plansQuery.data.current_plan_code}
              recommendedCode={plansQuery.data.recommended_plan_code}
            />
          ) : null}
          {me.status === 'FREE' && plansQuery.data ? (
            <div className={styles.noticeActions}>
              {plansQuery.data.plans
                .filter((plan) => plan.monthly_price > 0)
                .map((plan) => (
                  <Button
                    key={plan.code}
                    type="button"
                    variant={
                      (payPanel?.mode === 'subscribe' && payPanel.code === plan.code) ||
                      (payPanel?.mode !== 'subscribe' && plan.code === plansQuery.data.recommended_plan_code)
                        ? 'primary'
                        : 'secondary'
                    }
                    size="sm"
                    disabled={busy}
                    onClick={() => openSubscribe(plan.code)}
                  >
                    {me.pending_benefit || me.saved_benefit_months > 0 ? `${plan.name} 시작` : `${plan.name} 결제`}
                  </Button>
                ))}
            </div>
          ) : null}
          {oneTime ? (
            <div className={styles.noticeActions}>
              <Button type="button" variant="outlined" size="sm" disabled={busy} onClick={() => setTestPayOpen(true)}>
                1,000원 결제
              </Button>
            </div>
          ) : null}
          {me.status === 'GRANT' ? (
            <Text variant="bodyMd" color="gray500">
              무료 적용 중에는 직접 요금제를 바꿀 수 없어요.
            </Text>
          ) : null}
          {me.status === 'ACTIVE' && !oneTime && plansQuery.data ? (
            <div className={styles.noticeActions}>
              {plansQuery.data.plans
                .filter((plan) => plan.monthly_price > 0 && plan.code !== me.plan.code)
                .map((plan) => (
                  <Button
                    key={plan.code}
                    variant={plan.monthly_price > me.plan.monthly_price ? 'primary' : 'secondary'}
                    size="sm"
                    disabled={busy}
                    onClick={() => {
                      if (
                        plan.monthly_price > me.plan.monthly_price &&
                        payPanel?.mode === 'upgrade' &&
                        payPanel.preview.plan_code === plan.code
                      ) {
                        setPayPanel(null)
                        return
                      }
                      void openPlanChange(plan.code)
                    }}
                  >
                    {plan.name} {plan.monthly_price > me.plan.monthly_price ? '올리기' : '내리기'}
                  </Button>
                ))}
            </div>
          ) : null}
          {payPanel ? (
            <div className={styles.payPanel}>
              <div>
                <p className={styles.payAmountLabel}>오늘 결제 금액</p>
                <p className={styles.payAmount}>
                  {moneyLabel(todayCharge)}
                </p>
              </div>
              {payPanel.mode === 'subscribe' && selectedPlan && !freeMonthsFirst && !lockedBenefitPlan && me.carried_overage_amount > 0 ? (
                <p className={styles.sectionDesc}>
                  구독료 {moneyLabel(selectedPlan.monthly_price)} + 지난 초과 사용 {moneyLabel(me.carried_overage_amount)}
                </p>
              ) : null}
              {payPanel.mode === 'subscribe' && lockedBenefitPlan && savedPlan ? (
                <p className={styles.sectionDesc}>
                  저장된 무료 {me.saved_benefit_months}개월은 {savedPlan.name}으로 시작돼요. 지금은 결제되지 않아요.
                </p>
              ) : null}
              {payPanel.mode === 'subscribe' && freeMonthsFirst ? (
                <p className={styles.sectionDesc}>무료 개월이 먼저 적용돼요. 지금은 결제되지 않아요.</p>
              ) : null}
              {payPanel.mode === 'subscribe' && selectedPlan && !freeMonthsFirst && !lockedBenefitPlan ? (
                <p className={styles.sectionDesc}>
                  다음 결제부터는 같은 날 오전 10시에 {moneyLabel(selectedPlan.monthly_price)}이 결제돼요.
                </p>
              ) : null}
              {payPanel.mode === 'subscribe' && me.card ? (
                <div className={styles.cardChargeRow}>
                  <p className={styles.cardChargeText}>
                    {me.card.company} {me.card.last4}로 결제돼요.
                  </p>
                  {me.customer_key ? (
                    <Button type="button" size="sm" variant="secondary" disabled={busy} onClick={() => void changeCard()}>
                      카드 바꾸기
                    </Button>
                  ) : null}
                </div>
              ) : null}
              {payPanel.mode === 'upgrade' ? (
                <>
                  <p className={styles.sectionDesc}>
                    남은 {payPanel.preview.remaining_days}일 / {payPanel.preview.period_days}일 차액이에요. 결제일은 그대로이고, 다음 결제일부터는 월 {moneyLabel(payPanel.preview.new_monthly_price)}이에요.
                  </p>
                  <p className={styles.sectionDesc}>
                    {payPanel.preview.unlock_count > 0
                      ? `잠긴 학생 ${payPanel.preview.unlock_count}명이 풀려요.`
                      : '학생 한도와 알림톡 한도가 바로 늘어요.'}
                  </p>
                  {payPanel.preview.charge_amount > 0 ? (
                    <p className={styles.sectionDesc}>
                      이 차액만 따로 환불되지는 않아요. 7일은 처음 결제한 날부터이고, 그 안에 구독료를 환불할 때 함께 취소돼요.
                    </p>
                  ) : null}
                </>
              ) : null}
              {payPanel.mode === 'subscribe' ? (
                <button type="button" className={styles.detailToggle} onClick={() => setDetailsOpen((open) => !open)}>
                  {detailsOpen ? '안내 접기' : '해지·환불 안내'}
                </button>
              ) : null}
              {detailsOpen && payPanel.mode === 'subscribe' ? (
                <div>
                  {todayCharge === 0 ? (
                    <>
                      <p className={styles.sectionDesc}>
                        지금은 결제되지 않아요. 고른 요금제를 바로 쓰고, 무료 개월이 끝나는 날 오전 10시부터 매달 그 날 결제돼요.
                      </p>
                      <p className={styles.sectionDesc}>
                        오늘은 환불할 금액이 없어요. 나중에 낸 결제는 결제일부터 7일 이내이고, 그 기간에 알림톡을 30통 이하로 보냈으면 전액을 돌려받을 수 있어요.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className={styles.sectionDesc}>
                        해지하면 이번 결제 기간이 끝날 때까지 쓸 수 있고, 그다음 결제는 없어요.
                      </p>
                      <p className={styles.sectionDesc}>
                        결제가 되면 그때부터 유료 요금제를 이용할 수 있어요. 결제일부터 7일 이내이고, 그 기간에 알림톡을 30통 이하로 보냈으면 결제 내역에서 전액을 돌려받을 수 있어요. 자동 환불은 계정당 한 번이고, 같은 카드(카드사와 끝 4자리)로 30일 안에 환불한 적이 있으면 문의로 받아요.
                      </p>
                    </>
                  )}
                  <BusinessInfo tone="light" />
                </div>
              ) : null}
              {payPanel.mode === 'subscribe' ? (
                <div>
                  <Text variant="labelSm" color="gray700" as="span">
                    혜택 코드
                  </Text>
                  {me.pending_benefit ? (
                    <div>
                      <p className={styles.sectionDesc}>
                        대기 중인 혜택은 {me.pending_benefit.months}개월이에요. 결제하면 고른 요금제를 바로 쓰고, 그 개월은 청구되지 않아요.
                      </p>
                      <Button type="button" variant="secondary" size="sm" disabled={busy} onClick={() => void removePendingBenefit()}>
                        코드 빼기
                      </Button>
                    </div>
                  ) : null}
                  <Input
                    value={benefitCode}
                    onChange={(event) => setBenefitCode(event.target.value)}
                    placeholder="없으면 비워 두세요"
                  />
                  <p className={styles.sectionDesc}>
                    코드를 적으면 그 개월 동안은 고른 요금제를 바로 쓰고 요금은 청구되지 않아요. 혜택이 끝나면 같은 날부터 결제돼요.
                  </p>
                </div>
              ) : null}
              <p className={styles.testNote}>
                테스트라 돈이 나가지 않아요. 국내 카드 번호 앞 6자리만 실제와 같으면 되고, 나머지는 아무 숫자예요. 휴대폰 인증번호는 000000이에요. 해외카드는 안 돼요.
              </p>
              <label className={styles.agreeRow}>
                <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
                <span>
                  {consentText}{' '}
                  <Link href="/terms" className={styles.agreeLink}>이용약관</Link>
                  {' · '}
                  <Link href="/refund" className={styles.agreeLink}>환불 규정</Link>
                </span>
              </label>
              <Button type="button" variant="primary" size="md" disabled={busy || !agreed} onClick={() => void pay()}>
                결제하기
              </Button>
            </div>
          ) : null}
        </section>
      </div>

      <ConfirmModal
        isOpen={confirmOn}
        onClose={() => setConfirmOn(false)}
        onConfirm={() => void toggle(true)}
        title="초과 사용을 켤까요?"
        descriptions={overageEnableCopy(me)}
        confirmLabel="켜기"
      />
      <ConfirmModal
        isOpen={testPayOpen}
        onClose={() => setTestPayOpen(false)}
        onConfirm={() => {
          void payTest()
        }}
        title="1,000원을 결제할까요?"
        descriptions={['일반결제창이 열려요. 결제해도 요금제와 이용 기간은 바뀌지 않아요.']}
        confirmLabel="결제하기"
      />
      <ConfirmModal
        isOpen={planAction != null}
        onClose={() => setPlanAction(null)}
        onConfirm={() => void confirmPlanAction()}
        title={planCopy.title}
        descriptions={planCopy.descriptions}
        confirmLabel={planCopy.confirmLabel}
        confirmVariant={planAction?.kind === 'cancel' ? 'danger' : 'primary'}
      />
      <ConfirmModal
        isOpen={refundRow != null}
        onClose={() => setRefundRow(null)}
        onConfirm={() => {
          if (!refundRow) return
          const row = refundRow
          setBusy(true)
          void billingService
            .refundInvoice(row.id)
            .then(async () => {
              success('환불했어요. 무료 요금제로 바뀌었어요.')
              setRefundRow(null)
              await queryClient.invalidateQueries({ queryKey: ['billing'] })
            })
            .catch((err: unknown) => {
              error(apiErrorMessage(err, '환불하지 못했어요.'))
            })
            .finally(() => setBusy(false))
        }}
        title="이 결제를 환불할까요?"
        descriptions={
          refundRow
            ? [
                `${moneyLabel(refundRow.refund_amount ?? 0)}을 환불하고 바로 무료로 바뀌어요.`,
                ...(refundRow.includes_upgrade ? ['요금제를 올리며 낸 차액도 함께 취소돼요.'] : []),
                refundRow.locked_students.length === 0
                  ? '잠기는 학생은 없어요.'
                  : `잠기는 학생은 ${refundRow.locked_students
                      .slice(0, 4)
                      .map((student) => student.name)
                      .join(', ')}${refundRow.locked_students.length > 4 ? ` 외 ${refundRow.locked_students.length - 4}명` : ''}이에요.`,
                '카드사 반영에는 며칠 걸릴 수 있어요.',
              ]
            : []
        }
        confirmLabel="환불 받기"
        confirmVariant="danger"
      />
    </div>
  )
}

function planActionCopy(
  action:
    | { kind: 'change'; preview: PlanPreview }
    | { kind: 'cancel' }
    | { kind: 'undo-cancel' }
    | { kind: 'undo-down' }
    | null,
  periodEnd: string | null,
  status: string | null,
  benefitPeriod: boolean,
  cancelScheduled: boolean,
): { title: string; descriptions: string[]; confirmLabel: string } {
  if (!action || action.kind === 'undo-down') {
    return {
      title: '요금제 내리기를 취소할까요?',
      descriptions: ['다음 결제일에도 지금 요금제를 그대로 써요.'],
      confirmLabel: '내리기 취소',
    }
  }
  if (action.kind === 'undo-cancel') {
    return {
      title: '해지를 취소할까요?',
      descriptions: ['다음 결제일에도 지금 요금제로 결제돼요.'],
      confirmLabel: '해지 취소',
    }
  }
  if (action.kind === 'cancel' && status === 'PAST_DUE') {
    return {
      title: '요금제를 해지할까요?',
      descriptions: [
        '바로 무료로 바뀌고, 한도를 넘는 학생은 잠겨요.',
        '못 받은 초과 사용이 있으면 다음에 결제할 때 같이 내요.',
      ],
      confirmLabel: '해지하기',
    }
  }
  if (action.kind === 'cancel') {
    return {
      title: '요금제를 해지할까요?',
      descriptions: benefitPeriod
        ? [
            periodEnd
              ? `${resetDayLabel(periodEnd)}까지는 지금 요금제를 그대로 써요. 그다음 무료가 돼요.`
              : '이번 기간이 끝나면 무료가 돼요.',
            '아직 남은 혜택 개월은 다음 구독으로 넘어가지 않아요.',
          ]
        : [
            periodEnd
              ? `${resetDayLabel(periodEnd)}까지는 지금 요금제를 그대로 써요.`
              : '이번 결제 기간이 끝날 때까지 지금 요금제를 그대로 써요.',
            '그때 초과 사용이 있으면 그 금액만 결제되고, 그 뒤 무료가 돼요.',
            '그 전에 해지 취소로 되돌릴 수 있어요.',
          ],
      confirmLabel: '해지하기',
    }
  }
  const preview = action.preview
  if (preview.direction === 'UP') {
    return {
      title: `${preview.plan_name} 요금제로 올릴까요?`,
      descriptions: [
        preview.charge_amount > 0
          ? `오늘 ${moneyLabel(preview.charge_amount)}이 결제돼요. 남은 ${preview.remaining_days}일 / ${preview.period_days}일 차액이에요.`
          : '오늘은 결제하지 않고 바로 바뀌어요.',
        `다음 결제일부터는 월 ${moneyLabel(preview.new_monthly_price)}이에요. 결제일은 그대로예요.`,
        preview.unlock_count > 0 ? `잠긴 학생 ${preview.unlock_count}명이 풀려요.` : '학생 한도와 알림톡 한도가 바로 늘어요.',
      ],
      confirmLabel: preview.charge_amount > 0 ? '결제하고 올리기' : '올리기',
    }
  }
  const names = preview.locked_students.map((student) => student.name)
  const shown = names.slice(0, 4).join(', ')
  return {
    title: `${preview.plan_name} 요금제로 내릴까요?`,
    descriptions: [
      `${resetDayLabel(preview.effective_at)}부터 월 ${moneyLabel(preview.new_monthly_price)}이에요. 그때까지는 지금 요금제예요.`,
      ...(cancelScheduled ? ['해지 예약은 취소되고, 다음 결제일부터 이 요금제로 결제돼요.'] : []),
      names.length === 0
        ? '그때 잠기는 학생은 없어요.'
        : `그때 잠기는 학생은 ${shown}${names.length > 4 ? ` 외 ${names.length - 4}명` : ''}이에요.`,
    ],
    confirmLabel: '내리기 예약',
  }
}

function invoicePill(status: string): string {
  if (status === 'PAID') return styles.pillPaid
  if (status === 'FAILED') return styles.pillError
  if (status === 'PENDING') return styles.pillWarn
  return styles.pillMuted
}

function invoiceStatus(row: BillingInvoice): string {
  if (row.refund_status === 'REQUESTED') return '환불 처리 중'
  if (row.status === 'PAID') return '결제됨'
  if (row.status === 'FAILED') return '거절됨'
  if (row.status === 'PENDING') return '확인 중'
  if (row.status === 'REFUNDED') return '환불됨'
  if (row.status === 'PARTIALLY_REFUNDED') return '일부 환불'
  return row.status
}

function invoiceMoney(row: BillingInvoice): string {
  const extra = row.overage_amount + row.carried_amount
  if (row.plan_amount > 0 && extra > 0) {
    return `${moneyLabel(row.total_amount)} · 구독료 ${moneyLabel(row.plan_amount)} + 초과 ${moneyLabel(extra)}`
  }
  return moneyLabel(row.total_amount)
}

function InvoiceList({
  rows,
  hasMore,
  loadingMore,
  onMore,
  onRefund,
}: {
  rows: BillingInvoice[]
  hasMore: boolean
  loadingMore: boolean
  onMore: () => void
  onRefund: (row: BillingInvoice) => void
}) {
  if (rows.length === 0) {
    return (
      <Text variant="bodyMd" color="gray500">
        결제 내역이 없어요.
      </Text>
    )
  }
  return (
    <>
      <div className={styles.invoiceList}>
        {rows.map((row) => (
          <div key={row.id} className={styles.invoiceRow}>
            <div className={styles.invoiceMain}>
              <div className={styles.invoiceTitle}>
                <span className={styles.invoiceName}>{row.kind === 'TEST' ? '일반결제 확인 1,000원' : row.plan_name}</span>
                <span className={`${styles.pill} ${invoicePill(row.refund_status === 'REQUESTED' ? 'PENDING' : row.status)}`}>{invoiceStatus(row)}</span>
              </div>
              <p className={styles.invoiceMeta}>
                {invoiceMoney(row)}
                {row.paid_at ? ` · ${resetDayLabel(row.paid_at)}` : ''}
              </p>
              {row.refund_status === 'DONE' && row.refunded_amount != null ? (
                <p className={styles.sectionDesc}>
                  {moneyLabel(row.refunded_amount)} 환불 · {row.refunded_at ? resetDayLabel(row.refunded_at) : ''}
                </p>
              ) : null}
              {row.refund_status === 'FAILED' && row.refund_failure_reason ? (
                <p className={styles.sectionDesc}>환불이 되지 않았어요. {row.refund_failure_reason}</p>
              ) : null}
              {row.refund_block_reason ? <p className={styles.sectionDesc}>{row.refund_block_reason}</p> : null}
            </div>
            <div className={styles.invoiceActions}>
              {row.refundable ? (
                <Button type="button" variant="danger" size="sm" onClick={() => onRefund(row)}>
                  환불 받기
                </Button>
              ) : null}
              {httpsUrlOrNull(row.receipt_url) ? (
                <a href={httpsUrlOrNull(row.receipt_url)!} target="_blank" rel="noreferrer">
                  <Button variant="ghost" size="sm">
                    영수증
                  </Button>
                </a>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {hasMore ? (
        <Button type="button" variant="secondary" size="sm" disabled={loadingMore} onClick={onMore}>
          {loadingMore ? '불러오는 중…' : '이전 결제 보기'}
        </Button>
      ) : null}
      <Text variant="bodyMd" color="gray500">
        클랫 오류나 중복 결제라면 010-7324-7708로 문의해 주세요.
      </Text>
    </>
  )
}
