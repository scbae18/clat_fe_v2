'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { loadTossPayments } from '@tosspayments/tosspayments-sdk'
import Button from '@/components/common/Button'
import ConfirmModal from '@/components/common/ConfirmModal/ConfirmModal'
import Input from '@/components/common/Input'
import Modal from '@/components/common/Modal'
import Text from '@/components/common/Text'
import CloseIcon from '@/assets/icons/plan/icon-x-close.svg'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import UsersIcon from '@/assets/icons/plan/icon-users-02.svg'
import MessageIcon from '@/assets/icons/plan/icon-message-circle.svg'
import PlusCircleIcon from '@/assets/icons/plan/icon-plus-circle.svg'
import { actionErrorMessage, apiErrorMessage } from '@/lib/api/http'
import { beginBillingCard, isCardCancel, withBillingProgress } from '@/lib/billingCard'
import { kstDateLabel, moneyLabel, resetDayLabel, type EnforcedBilling } from '@/lib/billingView'
import { isOneTimeCheckout } from '@/lib/oneTimeCheckout'
import { billingService, type BillingPlans, type PlanPreview } from '@/services/billing'
import { useUserStore } from '@/stores/userStore'
import useToast from '@/hooks/useToast'
import * as billingStyles from '../../billing/billing.css'
import * as styles from '../me.css'

type BillingCycle = 'month' | 'year'
type PlanRow = BillingPlans['plans'][number]

type PayPanel =
  | { mode: 'subscribe'; code: string }
  | { mode: 'upgrade'; preview: Extract<PlanPreview, { direction: 'UP' }> }

type MePlanChangeModalProps = {
  open: boolean
  onClose: () => void
  onAskCancel?: () => void
  enforced: EnforcedBilling
  email?: string | null
  name?: string | null
}

export function MePlanChangeModal({ open, onClose, onAskCancel, enforced, email, name }: MePlanChangeModalProps) {
  const queryClient = useQueryClient()
  const { success, error } = useToast()
  const user = useUserStore((state) => state.user)
  const [busy, setBusy] = useState(false)
  const [step, setStep] = useState<'plans' | 'checkout'>('plans')
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('month')
  const [payPanel, setPayPanel] = useState<PayPanel | null>(null)
  const [downPreview, setDownPreview] = useState<Extract<PlanPreview, { direction: 'DOWN' }> | null>(null)
  const [agreed, setAgreed] = useState(false)
  const [benefitCode, setBenefitCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [testPayOpen, setTestPayOpen] = useState(false)
  const oneTime = isOneTimeCheckout(enforced)

  const plansQuery = useQuery({
    queryKey: ['billing', 'plans'],
    queryFn: () => billingService.plans(),
    enabled: open,
    refetchOnWindowFocus: false,
    retry: false,
  })

  const close = () => {
    setStep('plans')
    setBillingCycle('month')
    setPayPanel(null)
    setDownPreview(null)
    setAgreed(false)
    setBenefitCode('')
    setAppliedCoupon('')
    setTestPayOpen(false)
    onClose()
  }

  const backToPlans = () => {
    setStep('plans')
    setPayPanel(null)
    setAgreed(false)
  }

  const selectCycle = (next: BillingCycle) => {
    const activeCycle: BillingCycle = enforced.billing_cycle === 'YEAR' ? 'year' : 'month'
    const planCode =
      payPanel?.mode === 'upgrade'
        ? payPanel.preview.plan_code
        : payPanel?.mode === 'subscribe'
          ? payPanel.code
          : null
    if (
      step === 'checkout' &&
      planCode != null &&
      enforced.status !== 'FREE' &&
      planCode === enforced.plan.code &&
      next === activeCycle
    ) {
      return
    }
    setAgreed(false)
    if (step === 'checkout' && payPanel?.mode === 'upgrade') {
      void openPlanChange(payPanel.preview.plan_code, next)
      return
    }
    setBillingCycle(next)
  }

  const openPlanChange = async (planCode: string, cycle: BillingCycle = billingCycle) => {
    setBusy(true)
    try {
      const preview = await billingService.previewPlanChange(planCode, cycle === 'year' ? 'YEAR' : 'MONTH')
      setBillingCycle(cycle)
      if (preview.direction === 'UP') {
        setDownPreview(null)
        setPayPanel({ mode: 'upgrade', preview })
        setAgreed(false)
        setStep('checkout')
        return
      }
      setPayPanel(null)
      setStep('plans')
      setDownPreview(preview)
    } catch (err) {
      error(apiErrorMessage(err, '요금제 변경을 확인하지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

  const confirmDown = async () => {
    if (!downPreview) return
    setBusy(true)
    try {
      const hadCancel = Boolean(enforced.billing?.cancel_at_period_end)
      await billingService.changePlan(downPreview.plan_code, downPreview.cycle)
      success(
        hadCancel
          ? `${downPreview.plan_name} 요금제로 바꾸는 날을 예약했어요. 해지 예약은 취소됐어요.`
          : `${downPreview.plan_name} 요금제로 바꾸는 날을 예약했어요.`,
      )
      await queryClient.invalidateQueries({ queryKey: ['billing'] })
      close()
    } catch (err) {
      error(apiErrorMessage(err, '요금제를 바꾸지 못했어요.'))
    } finally {
      setBusy(false)
    }
  }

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

  const applyCoupon = () => {
    const typed = benefitCode.trim()
    if (!typed) {
      error('쿠폰 코드를 입력해 주세요.')
      return
    }
    setAppliedCoupon(typed)
    setAgreed(false)
  }

  const pay = async () => {
    if (!payPanel) return
    if (!agreed) {
      error('결제 내용에 동의해 주세요.')
      return
    }
    const couponApplied = appliedCoupon.length > 0 && appliedCoupon === benefitCode.trim()
    setBusy(true)
    try {
      if (oneTime) {
        const plan = plansQuery.data?.plans.find((row) => row.code === (payPanel.mode === 'subscribe' ? payPanel.code : ''))
        if (!plan) {
          error('결제할 요금제를 찾지 못했어요.')
          return
        }
        if (freeMonthsFirst) {
          if (couponApplied) await billingService.redeemBenefit(appliedCoupon, plan.code)
          const result = await billingService.startOneTimeBenefit(plan.code)
          success(
            result.enforced && result.billing?.no_charge_until
              ? `${plan.name} 요금제를 시작했어요. 무료 개월 동안은 결제되지 않아요.`
              : `${plan.name} 요금제를 시작했어요.`,
          )
          await queryClient.invalidateQueries({ queryKey: ['billing'] })
          close()
          return
        }
        const clientKey = process.env.NEXT_PUBLIC_TOSS_PAYMENTS_ONETIME_CLIENT_KEY
        if (!clientKey) {
          error('결제 키가 없습니다.')
          return
        }
        const order = await billingService.createOrder(plan.code)
        sessionStorage.setItem('clat.billing.orderId', order.order_id)
        sessionStorage.setItem('clat.billing.orderAmount', String(order.amount))
        const toss = await loadTossPayments(clientKey)
        const widgets = toss.widgets({ customerKey: order.customer_key })
        await widgets.setAmount({ currency: 'KRW', value: order.amount })
        const orderName = `클랫 ${plan.name} 1개월`
        const origin = window.location.origin
        const paymentWindow = await widgets.renderPaymentWindow({
          orderName,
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
                orderName,
                successUrl: `${origin}/billing/checkout/success`,
                failUrl: `${origin}/billing/checkout/fail`,
                customerEmail: email || user?.email || undefined,
                customerName: name || user?.name || undefined,
              })
              resolve()
            } catch (err) {
              reject(err)
            }
          })
        })
        return
      }
      if (payPanel.mode === 'upgrade') {
        await withBillingProgress('요금제를 바꾸는 중…', () =>
          billingService.changePlan(payPanel.preview.plan_code, payPanel.preview.cycle),
        )
        success(`${payPanel.preview.plan_name} 요금제로 바꿨어요.`)
        await queryClient.invalidateQueries({ queryKey: ['billing'] })
        close()
        return
      }
      const plan = plansQuery.data?.plans.find((row) => row.code === payPanel.code)
      if (!plan || !enforced.customer_key) {
        error('결제 정보를 만들지 못했어요. 화면을 다시 열어 주세요.')
        return
      }
      if (couponApplied) await billingService.redeemBenefit(appliedCoupon, plan.code)
      if (!enforced.card) {
        const opening = beginBillingCard({
          customerKey: enforced.customer_key,
          intent: 'subscribe',
          planCode: plan.code,
          planName: plan.name,
          cycle: billingCycle === 'year' ? 'YEAR' : 'MONTH',
          email,
          name,
        })
        close()
        await opening
        return
      }
      const result = await withBillingProgress('결제하는 중…', () =>
        billingService.subscribe(plan.code, billingCycle === 'year' ? 'YEAR' : 'MONTH'),
      )
      success(
        result.enforced && result.billing?.no_charge_until
          ? `${plan.name} 요금제를 시작했어요. 혜택 기간이 끝난 뒤 결제돼요.`
          : `${plan.name} 요금제로 결제했어요.`,
      )
      await queryClient.invalidateQueries({ queryKey: ['billing'] })
      close()
    } catch (err) {
      if (isCardCancel(err)) return
      error(actionErrorMessage(err, '결제를 시작하지 못했어요.'))
    } finally {
      setBusy(false)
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
              customerEmail: email || user?.email || undefined,
              customerName: name || user?.name || undefined,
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

  const plans = plansQuery.data?.plans ?? []
  const currentCode = plansQuery.data?.current_plan_code ?? enforced.plan.code
  const currentCycle: BillingCycle = enforced.billing_cycle === 'YEAR' ? 'year' : 'month'
  const recommendedCode = plansQuery.data?.recommended_plan_code
  const currentPrice =
    plans.find((plan) => plan.code === currentCode)?.monthly_price ?? enforced.plan.monthly_price
  const changeLocked = enforced.status === 'GRANT' || enforced.status === 'PAST_DUE' || (oneTime && enforced.status !== 'FREE')
  const studentRemain =
    enforced.students.limit == null
      ? '학생 제한 없음'
      : `학생 ${Math.max(0, enforced.students.limit - enforced.students.count).toLocaleString('ko-KR')}명 남음`
  const messageRemain =
    enforced.messages.remaining == null
      ? '알림톡 제한 없음'
      : `알림톡 ${Math.max(0, enforced.messages.remaining).toLocaleString('ko-KR')}통 남음`
  const includedMessages = enforced.messages.included
  const usedMessages = enforced.messages.used + enforced.messages.reserved
  const usagePercent =
    includedMessages != null && includedMessages > 0
      ? Math.min(100, Math.max(0, (usedMessages / includedMessages) * 100))
      : 0
  const downCopy = downPreview
    ? downgradeCopy(downPreview, Boolean(enforced.billing?.cancel_at_period_end))
    : null

  const choosePlan = (plan: PlanRow) => {
    const samePlan = plan.code === currentCode
    const current = samePlan && (enforced.status === 'FREE' || billingCycle === currentCycle)
    if (changeLocked || busy || current) return
    if (plan.code === 'FREE' && enforced.status !== 'FREE') {
      close()
      onAskCancel?.()
      return
    }
    if (enforced.status === 'FREE') {
      if (plan.monthly_price <= 0) return
      setDownPreview(null)
      setPayPanel({ mode: 'subscribe', code: plan.code })
      setAgreed(false)
      setStep('checkout')
      return
    }
    if (oneTime) return
    void openPlanChange(plan.code)
  }

  const selectedPlan =
    payPanel?.mode === 'subscribe'
      ? plans.find((plan) => plan.code === payPanel.code) ?? null
      : payPanel?.mode === 'upgrade'
        ? plans.find((plan) => plan.code === payPanel.preview.plan_code) ?? null
        : null
  const couponApplied = appliedCoupon.length > 0 && appliedCoupon === benefitCode.trim()
  const pendingMatches = Boolean(selectedPlan && enforced.pending_benefit)
  const savedPlan = enforced.saved_benefit_plan
  const freeMonthsFirst = Boolean(
    couponApplied ||
      pendingMatches ||
      (selectedPlan && enforced.saved_benefit_months > 0 && (!savedPlan || savedPlan.code === selectedPlan.code)),
  )
  const lockedBenefitPlan = Boolean(
    selectedPlan &&
      !couponApplied &&
      !enforced.pending_benefit &&
      enforced.saved_benefit_months > 0 &&
      savedPlan &&
      savedPlan.code !== selectedPlan.code,
  )
  const priceBasis =
    payPanel?.mode === 'upgrade'
      ? payPanel.preview.new_monthly_price
      : (selectedPlan?.monthly_price ?? 0)
  const carried =
    payPanel?.mode === 'subscribe' && !freeMonthsFirst && !lockedBenefitPlan
      ? enforced.carried_overage_amount
      : 0
  const credit = payPanel?.mode === 'upgrade' ? payPanel.preview.credit_amount : 0
  const recurring =
    payPanel?.mode === 'upgrade'
      ? payPanel.preview.recurring_amount
      : annualPrice(lockedBenefitPlan ? (savedPlan?.monthly_price ?? 0) : priceBasis, billingCycle)
  const catalog =
    payPanel?.mode === 'upgrade'
      ? credit > 0
        ? payPanel.preview.catalog_amount
        : payPanel.preview.charge_amount
      : annualPrice(priceBasis, billingCycle) + carried
  const todayCharge = oneTime
    ? freeMonthsFirst
      ? 0
      : (selectedPlan?.monthly_price ?? 0)
    : freeMonthsFirst || lockedBenefitPlan
      ? 0
      : payPanel?.mode === 'upgrade'
        ? payPanel.preview.charge_amount
        : catalog
  const monthlyAfter = recurring
  const renewsAt = payPanel?.mode === 'upgrade' ? payPanel.preview.renews_at ?? null : null
  const renewsLabel = renewsAt ? kstDateLabel(renewsAt, 'ymd') : ''
  const samePlan = payPanel?.mode === 'upgrade' && payPanel.preview.plan_code === enforced.plan.code
  const benefitConsent =
    billingCycle === 'year'
      ? `지금은 결제되지 않고 고른 요금제를 바로 이용합니다. 무료 개월이 끝나는 날 오전 10시부터 매년 그 날 ${moneyLabel(monthlyAfter)}이 자동 결제됩니다. 혜택이 이어지는 달은 초과분도 청구하지 않고, 끝난 뒤 그 사이 달에는 초과 알림톡이 있을 때만 결제되는 것에 동의합니다.`
      : `지금은 결제되지 않고 고른 요금제를 바로 이용합니다. 무료 개월이 끝나는 날 오전 10시부터 매달 그 날 ${moneyLabel(monthlyAfter)}이 자동 결제됩니다. 혜택이 이어지는 달은 초과분도 청구하지 않고, 끝난 뒤에는 초과 알림톡이 구독료와 함께 결제되는 것에 동의합니다.`
  const consentText = oneTime
    ? freeMonthsFirst
      ? `지금은 결제되지 않고 고른 요금제를 바로 이용합니다. 무료 개월이 끝나면 자동으로 결제되지 않고 무료 요금제로 바뀌는 것에 동의합니다.`
      : `오늘 ${moneyLabel(selectedPlan?.monthly_price ?? 0)}이 결제되고, 한 달 동안 ${selectedPlan?.name ?? '요금제'}${objectParticle(selectedPlan?.name ?? '요금제')} 씁니다. 기간이 끝나면 자동으로 결제되지 않고 무료 요금제로 바뀌는 것에 동의합니다.`
    : payPanel?.mode === 'subscribe' && todayCharge === 0
      ? benefitConsent
      : payPanel?.mode === 'upgrade' && billingCycle === 'year' && renewsLabel
        ? todayCharge === 0
          ? `오늘은 결제되지 않고 바로 바뀝니다. 다음 연 결제는 ${renewsLabel}에 ${moneyLabel(recurring)}이고, 그 사이에는 초과 알림톡이 있을 때만 결제되는 것에 동의합니다.`
          : `오늘 ${moneyLabel(todayCharge)}이 결제됩니다. 다음 연 결제는 ${renewsLabel}에 ${moneyLabel(recurring)}이고, 그 사이에는 초과 알림톡이 있을 때만 결제되는 것에 동의합니다.`
        : payPanel?.mode === 'upgrade'
          ? todayCharge === 0
            ? `오늘은 결제되지 않고 바로 바뀝니다. 다음 결제일부터 월 ${moneyLabel(recurring)}이 결제되는 것에 동의합니다.`
            : `오늘 ${moneyLabel(todayCharge)}이 결제되고 그때부터 바꾼 요금제를 이용할 수 있으며, 다음 결제일부터 월 ${moneyLabel(recurring)}이 결제되는 것에 동의합니다.`
          : billingCycle === 'year'
            ? `오늘 ${moneyLabel(todayCharge)}이 결제되고 그때부터 유료 요금제를 이용할 수 있으며, 이후 매년 이 날 오전 10시에 ${moneyLabel(monthlyAfter)}이 자동 결제됩니다. 그 사이 달에 초과 알림톡이 있으면 매달 기준일에 그것만 결제되는 것에 동의합니다.`
            : `오늘 ${moneyLabel(todayCharge)}이 결제되고 그때부터 유료 요금제를 이용할 수 있으며, 이후 매달 이 날 오전 10시에 ${moneyLabel(monthlyAfter)}이 자동 결제되는 것에 동의합니다.`
  const noticeLines = payPanel
    ? oneTime
      ? freeMonthsFirst
        ? [
            '무료 개월 동안은 결제되지 않고 고른 요금제를 바로 써요.',
            '무료 개월이 끝나면 무료 요금제로 바뀌어요.',
          ]
        : [
          '부가세 포함 · 한 달만 결제되고 다음 달 요금은 자동으로 빠지지 않아요.',
          '기간이 끝나면 무료 요금제로 바뀌어요. 이용 중에는 연장하지 않아요.',
          '환불은 문의로 받아요.',
        ]
      : checkoutNotices({
        cycle: billingCycle,
        todayCharge,
        monthlyAfter,
        payPanel,
        credit,
        carried,
        lockedBenefitPlan,
        savedPlanName: savedPlan?.name ?? null,
        savedMonths: enforced.saved_benefit_months,
        renewsLabel,
        samePlan,
      })
    : []

  return (
    <>
      <Modal isOpen={open} onClose={close} size="plans">
        <div className={styles.planModal}>
          <div className={styles.planModalHead}>
            {step === 'checkout' ? (
              <button type="button" className={styles.planBack} onClick={backToPlans}>
                <ArrowLeftIcon width={24} height={24} />
                {oneTime && (enforced.pending_benefit || enforced.saved_benefit_months > 0) ? '시작하기' : '결제하기'}
              </button>
            ) : (
              <div>
                <h2 className={styles.planModalTitle}>요금제</h2>
                <p className={styles.planModalSubtitle}>학원 강사를 위한 플랫폼 클랫</p>
              </div>
            )}
            <div className={styles.planHeadActions}>
              {step === 'plans' && !oneTime ? (
                <div className={styles.cycleToggle} role="tablist" aria-label="결제 주기">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === 'month'}
                    className={billingCycle === 'month' ? styles.cycleOn : styles.cycleOff}
                    onClick={() => selectCycle('month')}
                  >
                    월간 결제
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === 'year'}
                    className={billingCycle === 'year' ? styles.cycleOn : styles.cycleOff}
                    onClick={() => selectCycle('year')}
                  >
                    연간 결제
                  </button>
                </div>
              ) : null}
              <button type="button" className={styles.planModalClose} onClick={close} aria-label="닫기">
                <CloseIcon width={24} height={24} />
              </button>
            </div>
          </div>

          {step === 'plans' ? (
            <>
              {plansQuery.isLoading ? <Text variant="bodyMd" color="gray500">요금제를 불러오는 중…</Text> : null}
              {plansQuery.isError ? (
                <Text variant="bodyMd" color="gray500">
                  {apiErrorMessage(plansQuery.error, '요금제를 불러오지 못했어요.')}
                </Text>
              ) : null}
              {enforced.status === 'GRANT' ? (
                <Text variant="bodyMd" color="gray500">
                  무료 적용 중에는 직접 요금제를 바꿀 수 없어요.
                </Text>
              ) : null}
              {enforced.status === 'PAST_DUE' ? (
                <Text variant="bodyMd" color="gray500">
                  결제 대기 중에는 요금제를 바꿀 수 없어요.
                </Text>
              ) : null}
              {plans.length > 0 ? (
                <div className={styles.planCardRow}>
                  {plans.map((plan) => {
                    const samePlan = plan.code === currentCode
                    const current = samePlan && (enforced.status === 'FREE' || billingCycle === currentCycle)
                    const leaveForFree = plan.code === 'FREE' && enforced.status !== 'FREE'
                    const recommended = plan.code === recommendedCode && !current
                    const higher = plan.monthly_price > currentPrice
                    const shownPrice = annualPrice(plan.monthly_price, billingCycle)
                    const actionLabel = current
                      ? '현재 요금제'
                        : oneTime
                        ? enforced.pending_benefit
                          ? `${plan.name} 시작`
                          : `${plan.name} 결제`
                        : leaveForFree
                        ? '해지하기'
                        : samePlan
                          ? billingCycle === 'year'
                            ? '연간으로 바꾸기'
                            : '월간으로 바꾸기'
                          : `${plan.name}${planParticle(plan.name)} ${higher ? '올리기' : '내리기'}`
                    const actionClass = current
                      ? styles.planBtnCurrent
                      : recommended && higher
                        ? styles.planBtnSolid
                        : higher
                          ? styles.planBtnUp
                          : styles.planBtnDown
                    return (
                      <article
                        key={plan.code}
                        className={recommended ? styles.planCardRecommended : styles.planCard}
                      >
                        <div className={styles.planCardTop}>
                          <h3 className={styles.planCardName}>{plan.name}</h3>
                          {current ? <span className={styles.planBadgeCurrent}>이용 중</span> : null}
                          {recommended ? <span className={styles.planBadgeRecommend}>추천</span> : null}
                        </div>
                        <div className={styles.planPriceRow}>
                          <span className={styles.planPriceNum}>{shownPrice.toLocaleString('ko-KR')}</span>
                          <span className={styles.planPriceUnit}>{billingCycle === 'year' ? '원 / 년' : '원 / 월'}</span>
                        </div>
                        {billingCycle === 'year' && shownPrice > 0 ? (
                          <p className={styles.planPriceEquiv}>
                            월 환산 {yearPerMonth(plan.monthly_price).toLocaleString('ko-KR')}원
                          </p>
                        ) : null}
                        <button
                          type="button"
                          className={actionClass}
                          disabled={current || changeLocked || busy}
                          onClick={() => choosePlan(plan)}
                        >
                          {actionLabel}
                        </button>
                        <hr className={styles.planDivider} />
                        <ul className={styles.planFeatureList}>
                          <li className={styles.planFeature}>
                            <span className={styles.planFeatureIcon}>
                              <UsersIcon width={16} height={16} />
                            </span>
                            <span className={styles.planFeatureText}>
                              {plan.student_limit == null
                                ? '학생 제한 없음'
                                : `학생 ${plan.student_limit.toLocaleString('ko-KR')}명`}
                            </span>
                          </li>
                          <li className={styles.planFeature}>
                            <span className={styles.planFeatureIcon}>
                              <MessageIcon width={16} height={16} />
                            </span>
                            <span className={styles.planFeatureText}>
                              알림톡 월 {plan.included_messages.toLocaleString('ko-KR')}통
                            </span>
                          </li>
                          <li className={styles.planFeature}>
                            <span className={styles.planFeatureIconMuted}>
                              <PlusCircleIcon width={16} height={16} />
                            </span>
                            <span className={styles.planFeatureMuted}>
                              {oneTime
                                ? '포함 통수에 닿으면 발송이 멈춰요'
                                : `초과 알림톡 통당 ${plan.overage_unit_price.toLocaleString('ko-KR')}원`}
                            </span>
                          </li>
                        </ul>
                        {current ? (
                          <div className={styles.planUsage}>
                            <p className={styles.planUsageLabel}>지금 사용량</p>
                            <p className={styles.planUsageLine}>{studentRemain}</p>
                            <p className={styles.planUsageLine}>{messageRemain}</p>
                            <div className={styles.planUsageTrack} aria-hidden>
                              <div className={styles.planUsageFill} style={{ width: `${usagePercent}%` }} />
                            </div>
                          </div>
                        ) : null}
                      </article>
                    )
                  })}
                </div>
              ) : null}
              <div className={styles.planFoot}>
                {oneTime ? (
                  <div className={styles.planTestPay}>
                    <Button
                      type="button"
                      variant="outlined"
                      size="sm"
                      disabled={busy}
                      onClick={() => setTestPayOpen(true)}
                    >
                      1,000원 결제
                    </Button>
                  </div>
                ) : null}
                <Link href="/help" className={styles.planHelpLink}>
                  결제 관련 도움말 ›
                </Link>
                <p className={styles.planFootNote}>
                  {oneTime
                    ? enforced.pending_benefit
                      ? `무료 ${enforced.pending_benefit.months}개월이 적용되어 있어요. 요금제를 고르면 결제 없이 바로 쓸 수 있어요.`
                      : '한 달을 결제하면 그 기간만 쓰고, 끝나면 무료 요금제로 바뀝니다. 포함 통수에 닿으면 발송이 멈춰요.'
                    : `초과 사용은 모든 요금제에서 통당 20원, 한 달 최대 1만 원까지예요. 올리기는 바로 적용돼요. ${changeTimingNote(enforced.status !== 'FREE' && enforced.billing_cycle === 'YEAR' ? 'year' : 'month')}`}
                </p>
              </div>
            </>
          ) : null}

          {step === 'checkout' && payPanel && selectedPlan ? (
            <div className={styles.checkoutGrid}>
              <div className={styles.checkoutCol}>
                <section>
                  <p className={styles.checkoutLabel}>선택한 요금제</p>
                  <div className={styles.selectedPlan}>
                    <div>
                      <p className={styles.selectedPlanName}>{selectedPlan.name}</p>
                      <p className={styles.selectedPlanMeta}>
                        {selectedPlan.student_limit == null
                          ? '학생 제한 없음'
                          : `학생 ${selectedPlan.student_limit.toLocaleString('ko-KR')}명`}
                        {' · '}
                        알림톡 월 {selectedPlan.included_messages.toLocaleString('ko-KR')}통
                      </p>
                    </div>
                    <button type="button" className={styles.changePlanLink} onClick={backToPlans}>
                      요금제 변경
                    </button>
                  </div>
                </section>

                {oneTime ? null : (
                <section>
                  <p className={styles.checkoutLabel}>결제 주기</p>
                  <div className={styles.cycleChoices}>
                    <button
                      type="button"
                      className={billingCycle === 'month' ? styles.cycleChoiceOn : styles.cycleChoiceOff}
                      disabled={busy || (enforced.status !== 'FREE' && selectedPlan.code === currentCode && currentCycle === 'month')}
                      onClick={() => selectCycle('month')}
                    >
                      <span className={styles.choiceRadio} data-on={billingCycle === 'month'} />
                      <span>
                        <span className={styles.choiceTitle}>월간 결제</span>
                        <span className={styles.choicePrice}>
                          {priceBasis.toLocaleString('ko-KR')}원 / 월
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      className={billingCycle === 'year' ? styles.cycleChoiceOn : styles.cycleChoiceOff}
                      disabled={busy || (enforced.status !== 'FREE' && selectedPlan.code === currentCode && currentCycle === 'year')}
                      onClick={() => selectCycle('year')}
                    >
                      <span className={styles.choiceRadio} data-on={billingCycle === 'year'} />
                      <span>
                        <span className={styles.choiceTitle}>연간 결제</span>
                        <span className={styles.choicePrice}>
                          {annualPrice(priceBasis).toLocaleString('ko-KR')}원 / 년
                        </span>
                      </span>
                    </button>
                  </div>
                </section>
                )}

                {enforced.status === 'FREE' ? (
                  <section>
                    <p className={styles.checkoutLabel}>쿠폰 코드</p>
                    {enforced.pending_benefit ? (
                      <div className={styles.planBenefit}>
                        <p className={styles.couponHint}>
                          {oneTime
                            ? `대기 중인 혜택은 ${enforced.pending_benefit.months}개월이에요. 시작하면 고른 요금제를 바로 쓰고, 그 개월은 청구되지 않아요.`
                            : `대기 중인 혜택은 ${enforced.pending_benefit.months}개월이에요. 카드를 등록하면 고른 요금제를 바로 쓰고, 그 개월은 청구되지 않아요.`}
                        </p>
                        <Button type="button" variant="secondary" size="sm" disabled={busy} onClick={() => void removePendingBenefit()}>
                          코드 빼기
                        </Button>
                      </div>
                    ) : null}
                    <div className={styles.couponRow}>
                      <Input
                        className={styles.couponInput}
                        value={benefitCode}
                        onChange={(event) => setBenefitCode(event.target.value)}
                        placeholder="쿠폰 코드를 입력하세요"
                      />
                      <Button type="button" variant="outlined" size="md" disabled={busy} onClick={applyCoupon}>
                        적용
                      </Button>
                    </div>
                    <p className={styles.couponHint}>
                      {oneTime
                        ? '코드를 적용하면 그 개월 동안은 고른 요금제를 바로 쓰고 요금은 청구되지 않아요. 끝난 뒤에는 무료 요금제로 바뀌어요.'
                        : '코드를 적용하면 그 개월 동안은 고른 요금제를 바로 쓰고 요금은 청구되지 않아요. 끝난 뒤에 고른 주기로 결제돼요.'}
                    </p>
                  </section>
                ) : null}

                {oneTime && freeMonthsFirst ? (
                  <section>
                    <p className={styles.checkoutLabel}>결제 수단</p>
                    <p className={styles.couponHint}>무료 개월이라 오늘은 결제하지 않아요.</p>
                  </section>
                ) : (
                <section>
                  <p className={styles.checkoutLabel}>결제 수단</p>
                  <button type="button" className={styles.payMethod} aria-pressed="true">
                    <span className={styles.choiceRadio} data-on="true" />
                    일반결제
                  </button>
                </section>
                )}
                {oneTime && !freeMonthsFirst ? (
                  <p className={styles.planFootNote}>
                    테스트라 돈이 나가지 않아요. 국내 카드 번호 앞 6자리만 실제와 같으면 되고, 나머지는 아무 숫자예요. 휴대폰 인증번호는 000000이에요. 해외카드는 안 돼요.
                  </p>
                ) : null}
              </div>

              <aside className={styles.summaryCard}>
                <h3 className={styles.summaryTitle}>결제 금액</h3>
                <div className={styles.summaryLine}>
                  <span>
                    {selectedPlan.name} · {oneTime ? '1개월' : billingCycle === 'year' ? '연간' : '월간'}
                  </span>
                  <span>{moneyLabel(oneTime ? todayCharge : catalog)}</span>
                </div>
                {credit > 0 ? (
                  <div className={styles.summaryLine}>
                    <span>이번 달 남은 요금</span>
                    <span>{`- ${moneyLabel(credit)}`}</span>
                  </div>
                ) : null}
                {enforced.status === 'FREE' ? (
                  <div className={styles.summaryLine}>
                    <span>쿠폰 할인</span>
                    <span>{todayCharge === 0 && catalog > 0 ? `- ${moneyLabel(catalog)}` : '- 0원'}</span>
                  </div>
                ) : null}
                <hr className={styles.summaryDivider} />
                <div>
                  <p className={styles.summaryTodayLabel}>오늘 결제 금액</p>
                  <p className={styles.summaryToday}>{moneyLabel(todayCharge)}</p>
                </div>
                <div className={styles.summaryNotes}>
                  {noticeLines.map((line) => (
                    <p key={line} className={styles.summaryNote}>{line}</p>
                  ))}
                </div>
                <label className={billingStyles.agreeRow}>
                  <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
                  <span>
                    {consentText} <Link href="/terms" className={billingStyles.agreeLink}>이용약관</Link>
                    {' · '}
                    <Link href="/refund" className={billingStyles.agreeLink}>환불 규정</Link>
                  </span>
                </label>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  fullWidth
                  disabled={busy || !agreed}
                  onClick={() => void pay()}
                >
                  {todayCharge === 0 ? '시작하기' : '결제하기'}
                </Button>
              </aside>
            </div>
          ) : null}
        </div>
      </Modal>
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
        isOpen={downCopy != null}
        onClose={() => setDownPreview(null)}
        onConfirm={() => void confirmDown()}
        title={downCopy?.title ?? ''}
        descriptions={downCopy?.descriptions}
        confirmLabel="내리기 예약"
      />
    </>
  )
}

function changeTimingNote(cycle: BillingCycle) {
  if (cycle === 'year') {
    return '연간에서 내리거나, 월간으로 바꾸거나, 해지하면 다음 연 결제일까지예요.'
  }
  return '월간을 내리거나 해지하면 다음 월 결제일부터예요. 더 낮은 연간만 다음 월 결제일부터고, 연간으로 바꾼 뒤 해지하면 다음 연 결제일까지예요.'
}

function annualPrice(monthly: number, cycle: BillingCycle = 'year') {
  return cycle === 'year' ? monthly * 10 : monthly
}

function yearPerMonth(monthly: number) {
  return Math.round((monthly * 10) / 12)
}

function planParticle(name: string) {
  const last = name.charCodeAt(name.length - 1)
  const hasBatchim = last >= 0xac00 && last <= 0xd7a3 && (last - 0xac00) % 28 !== 0
  return hasBatchim ? '으로' : '로'
}

function objectParticle(name: string) {
  const last = name.charCodeAt(name.length - 1)
  const hasBatchim = last >= 0xac00 && last <= 0xd7a3 && (last - 0xac00) % 28 !== 0
  return hasBatchim ? '을' : '를'
}

function downgradeCopy(preview: Extract<PlanPreview, { direction: 'DOWN' }>, cancelScheduled: boolean) {
  const names = preview.locked_students.map((student) => student.name)
  const shown = names.slice(0, 4).join(', ')
  return {
    title: `${preview.plan_name} 요금제로 내릴까요?`,
    descriptions: [
      `${resetDayLabel(preview.effective_at)}부터 ${preview.cycle === 'YEAR' ? '연' : '월'} ${moneyLabel(preview.recurring_amount)}이에요. 그때까지는 지금 요금제예요.`,
      ...(cancelScheduled ? ['해지 예약은 취소되고, 다음 결제일부터 이 요금제로 결제돼요.'] : []),
      names.length === 0
        ? '그때 잠기는 학생은 없어요.'
        : `그때 잠기는 학생은 ${shown}${names.length > 4 ? ` 외 ${names.length - 4}명` : ''}이에요.`,
    ],
  }
}

function checkoutNotices(input: {
  cycle: BillingCycle
  todayCharge: number
  monthlyAfter: number
  payPanel: PayPanel
  credit: number
  carried: number
  lockedBenefitPlan: boolean
  savedPlanName: string | null
  savedMonths: number
  renewsLabel: string
  samePlan: boolean
}) {
  const periodWord = input.cycle === 'year' ? '매년' : '매달'
  if (input.payPanel.mode === 'upgrade') {
    const limitLine =
      input.payPanel.preview.unlock_count > 0
        ? `잠긴 학생 ${input.payPanel.preview.unlock_count}명이 풀려요.`
        : '학생 한도와 알림톡 한도가 바로 늘어요.'
    if (input.cycle === 'year' && input.renewsLabel) {
      const chargeLine =
        input.todayCharge === 0
          ? `오늘은 결제되지 않아요. 다음 연 결제는 ${input.renewsLabel}에 ${moneyLabel(input.monthlyAfter)}이에요. 그 사이에는 초과 알림톡이 있을 때만 결제돼요.`
          : input.credit > 0
            ? `연 요금에서 이번 달에 남은 ${moneyLabel(input.credit)}을 뺐어요. 다음 연 결제는 ${input.renewsLabel}이에요. 그 사이에는 초과 알림톡이 있을 때만 결제돼요.`
            : `남은 ${input.payPanel.preview.remaining_days}일 / ${input.payPanel.preview.period_days}일 차액이에요. 다음 연 결제는 ${input.renewsLabel}에 ${moneyLabel(input.monthlyAfter)}이에요. 그 사이에는 초과 알림톡이 있을 때만 결제돼요.`
      return [chargeLine, ...(input.samePlan ? [] : [limitLine]), changeTimingNote(input.cycle)]
    }
    return [
      input.todayCharge === 0
        ? `오늘은 결제되지 않아요. 결제일은 그대로예요. 다음 결제일부터는 월 ${moneyLabel(input.monthlyAfter)}이에요.`
        : `남은 ${input.payPanel.preview.remaining_days}일 / ${input.payPanel.preview.period_days}일 차액이에요. 결제일은 그대로예요. 다음 결제일부터는 월 ${moneyLabel(input.monthlyAfter)}이에요.`,
      ...(input.samePlan ? [] : [limitLine]),
      `초과 알림톡은 매달 결제일 구독료와 함께 결제돼요. ${changeTimingNote(input.cycle)}`,
    ]
  }
  if (input.todayCharge === 0) {
    return [
      input.lockedBenefitPlan && input.savedPlanName
        ? `저장된 무료 ${input.savedMonths}개월은 ${input.savedPlanName}으로 바로 시작돼요. 지금은 결제되지 않아요.`
        : '지금은 결제되지 않아요. 고른 요금제를 바로 써요.',
      `무료 개월이 끝나는 날 오전 10시부터 ${periodWord} 그 날 ${moneyLabel(input.monthlyAfter)}이 자동 결제돼요.`,
      input.cycle === 'year'
        ? '혜택이 이어지는 달은 초과분도 청구하지 않아요. 끝난 뒤 그 사이 달에는 초과 알림톡이 있을 때만 결제돼요.'
        : '혜택이 이어지는 달은 초과분도 청구하지 않아요. 끝난 뒤에는 초과 알림톡이 구독료와 함께 결제돼요.',
      '오늘은 결제되지 않아 환불할 금액이 없어요. 나중에 낸 결제는 결제일부터 7일 이내이고, 그 기간에 알림톡을 30통 이하로 보냈으면 전액을 돌려받을 수 있어요.',
    ]
  }
  return [
    input.cycle === 'year'
      ? '부가세 포함 · 매년 이 날 오전 10시에 연 요금이 자동 결제돼요. 그 사이 달에 초과 알림톡이 있으면 매달 기준일에 그것만 결제돼요.'
      : '부가세 포함 · 매달 이 날 오전 10시에 자동 결제',
    ...(input.carried > 0
      ? [`지난 초과 사용 ${moneyLabel(input.carried)}이 이번 결제에 포함돼요.`]
      : []),
    `올리기는 바로 적용돼요. ${changeTimingNote(input.cycle)}`,
    '결제일부터 7일 이내이고 그 기간에 알림톡을 30통 이하로 보냈으면 전액을 돌려받을 수 있어요. 자동 환불은 계정당 한 번이고, 같은 카드로 30일 안에 환불한 적이 있으면 문의로 받아요.',
  ]
}
