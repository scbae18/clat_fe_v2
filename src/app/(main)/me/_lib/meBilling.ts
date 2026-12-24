import { kstDateLabel, kstHourLabel, moneyLabel, planMessageRemaining, resetDayLabel } from '@/lib/billingView'
import type { EnforcedBilling } from '@/lib/billingView'
import type { BillingInvoice } from '@/services/billing'
import { normalizeKoreanMobile } from '@/lib/phone'

export function displayPhone(phone: string | null | undefined): string {
  if (!phone) return ''
  return normalizeKoreanMobile(phone) ?? phone
}

export function wonLabel(amount: number): string {
  return `₩${amount.toLocaleString('ko-KR')}`
}

function benefitFreeUntil(me: EnforcedBilling): string | null {
  const iso = me.billing?.no_charge_until
  if (!iso || Date.parse(iso) <= Date.now()) return null
  return iso
}

export function planChips(me: EnforcedBilling): string[] {
  const chips: string[] = []
  if (me.billing?.cancel_at_period_end) chips.push('해지 예약')
  else if (me.status === 'PAST_DUE') chips.push('결제 대기')
  else if (me.status === 'ACTIVE') chips.push(me.checkout_mode === 'one_time' ? '이용 중' : '자동 갱신')
  if (me.status === 'GRANT' || me.status === 'FREE' || benefitFreeUntil(me)) chips.push('무료')
  return chips
}

export function freeUntilLabel(me: EnforcedBilling): string {
  const iso = me.status === 'GRANT' ? me.grant?.ends_at ?? null : benefitFreeUntil(me)
  if (!iso) return ''
  const day = kstDateLabel(iso, 'ymd')
  return day ? `무료 적용 ${day}까지` : ''
}

export function pastDueLines(me: EnforcedBilling): string[] {
  if (me.status !== 'PAST_DUE') return []
  const due = me.past_due
  const amount = due
    ? due.carried_amount > 0
      ? `결제할 금액은 ${moneyLabel(due.amount)}이에요. 구독료 ${moneyLabel(due.plan_amount)} + 지난 초과 사용 ${moneyLabel(due.carried_amount)}.`
      : `결제할 금액은 ${moneyLabel(due.amount)}이에요.`
    : '결제가 되지 않았어요.'
  const when = due?.next_attempt_at
    ? `다음 자동 결제는 ${kstHourLabel(due.next_attempt_at)}예요.`
    : me.past_due_until
      ? `${resetDayLabel(me.past_due_until)}까지 결제되지 않으면 무료로 바뀌어요.`
      : '지금 다시 결제할 수 있어요.'
  return [amount, ...(due?.failure_message ? [`거절 사유: ${due.failure_message}`] : []), when]
}

export function nextPayLine(me: EnforcedBilling): string {
  if (me.status === 'GRANT') {
    const day = me.grant?.ends_at ? kstDateLabel(me.grant.ends_at, 'ymd') : ''
    return day ? `다음 결제 ${day}` : ''
  }
  const billing = me.billing
  if (!billing) return ''
  if (me.checkout_mode === 'one_time') {
    const hold = benefitFreeUntil(me)
    if (hold) {
      const day = kstDateLabel(hold, 'ymd')
      return day ? `이용 종료 ${day}` : ''
    }
    const day = kstDateLabel(billing.next_billing_at, 'ymd')
    return day ? `이용 종료 ${day}` : ''
  }
  const hold = benefitFreeUntil(me)
  if (hold) {
    const day = kstDateLabel(hold, 'ymd')
    return day ? `다음 결제 ${day}` : ''
  }
  if (me.billing_cycle === 'YEAR' && billing.plan_renews_at && !billing.cancel_at_period_end) {
    const day = kstDateLabel(billing.plan_renews_at, 'ymd')
    const amount = billing.renewal_amount ?? me.plan.monthly_price * 10
    if (day && amount > 0) return `다음 결제 ${day} · ${wonLabel(amount)}`
  }
  if (me.billing_cycle === 'YEAR' && billing.next_amount <= 0) return ''
  const day = kstDateLabel(billing.next_billing_at, 'ymd')
  if (!day) return ''
  return `다음 결제 ${day} · ${wonLabel(billing.next_amount)}`
}

export function messageUsage(me: EnforcedBilling): { left: string; ratio: string; percent: number } {
  const { used, included, overage_used, reserved } = me.messages
  const leftCount = planMessageRemaining(me)
  const left = leftCount == null ? '제한 없음' : `${leftCount.toLocaleString('ko-KR')}통 남음`
  const consumed =
    included == null ? 0 : Math.min(included, Math.max(0, used - overage_used) + reserved)
  const ratio = included == null ? '' : `${consumed.toLocaleString('ko-KR')}/${included.toLocaleString('ko-KR')}`
  const percent = included != null && included > 0 ? Math.min(100, (consumed / included) * 100) : 0
  return { left, ratio, percent }
}

export function studentUsage(me: EnforcedBilling): { left: string; ratio: string; percent: number } {
  const { count, limit } = me.students
  const left = `${count.toLocaleString('ko-KR')}명`
  const ratio = limit == null ? '제한 없음' : `${count.toLocaleString('ko-KR')}/${limit.toLocaleString('ko-KR')}`
  const percent = limit != null && limit > 0 ? Math.min(100, (count / limit) * 100) : count > 0 ? 8 : 0
  return { left, ratio, percent }
}

export function overageSummary(me: EnforcedBilling): { policy: string; usage: string } {
  const inGrant = me.status === 'GRANT'
  const inBenefit = benefitFreeUntil(me) != null
  const policy = me.checkout_mode === 'one_time'
    ? '포함 통수에 닿으면 발송이 멈춰요.'
    : inGrant || inBenefit
    ? '무료 적용 중에는 요금이 없고 한 달 500통까지예요.'
    : '통당 20원, 한 달 최대 1만 원이에요.'
  const count = me.messages.overage_used
  const billable =
    me.checkout_mode !== 'one_time' &&
    !inGrant &&
    !inBenefit &&
    me.messages.overage_billable &&
    me.status !== 'FREE'
  const amount = billable ? me.billing?.next_overage_amount || count * 20 : 0
  return {
    policy,
    usage: `이번 기간 초과 ${count.toLocaleString('ko-KR')}통 · ${moneyLabel(amount)}`,
  }
}

export function invoiceTitle(row: BillingInvoice): string {
  if (row.kind === 'UPGRADE') return `${row.plan_name} 변경`
  if (row.kind === 'FINAL_OVERAGE') return `${row.plan_name} 초과 사용`
  if (row.kind === 'SUBSCRIPTION') return `${row.plan_name} 월 구독`
  if (row.kind === 'TEST') return '일반결제 확인 1,000원'
  return row.plan_name
}

export function invoiceStatusLabel(row: Pick<BillingInvoice, 'status' | 'refund_status'>): { label: string; failed: boolean } {
  if (row.refund_status === 'REQUESTED') return { label: '환불 처리 중', failed: false }
  if (row.status === 'FAILED') return { label: '결제 실패', failed: true }
  if (row.status === 'PAID') return { label: '결제됨', failed: false }
  if (row.status === 'PENDING') return { label: '확인 중', failed: false }
  if (row.status === 'REFUNDED') return { label: '환불됨', failed: false }
  if (row.status === 'PARTIALLY_REFUNDED') return { label: '일부 환불', failed: false }
  if (row.status === 'VOID') return { label: '취소됨', failed: false }
  return { label: row.status, failed: false }
}

export function invoiceDateLabel(iso: string | null): string {
  if (!iso) return ''
  return kstDateLabel(iso, 'dot')
}
