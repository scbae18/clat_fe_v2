import axiosInstance from '@/lib/api/axiosInstance'

type Envelope<T> = { success: boolean; data: T }

export type GrantNotice = {
  id: number
  plan_name: string
  months: number
  student_limit: number | null
  included_messages: number
  ends_at: string | null
}

export type BillingMe =
  | { enforced: false }
  | {
      enforced: true
      status: 'FREE' | 'GRANT' | 'ACTIVE' | 'PAST_DUE'
      plan: {
        code: string
        name: string
        student_limit: number | null
        included_messages: number
        monthly_price: number
      }
      billing_cycle?: 'MONTH' | 'YEAR'
      students: { count: number; limit: number | null }
      messages: {
        used: number
        reserved: number
        included: number | null
        remaining: number | null
        overage_enabled: boolean
        overage_used: number
        overage_cap: number
        overage_billable: boolean
        overage_available: boolean
        resets_at: string
      }
      grant: { plan_name: string; months: number; ends_at: string | null } | null
      card: { company: string; last4: string } | null
      cards: Array<{ id: number; company: string; last4: string; is_default: boolean }>
      customer_key: string | null
      checkout_mode?: 'billing' | 'one_time'
      pending_benefit: { months: number; plan_code: string | null; plan_name: string | null } | null
      saved_benefit_months: number
      saved_benefit_plan: { code: string; name: string; monthly_price: number } | null
      carried_overage_amount: number
      unsettled_overage_amount: number
      current_period_paid: boolean
      past_due_until: string | null
      past_due: {
        amount: number
        plan_amount: number
        carried_amount: number
        failure_message: string | null
        next_attempt_at: string | null
      } | null
      billing: {
        anchor_day: number | null
        next_billing_at: string
        next_amount: number
        next_plan_amount: number
        next_overage_amount: number
        next_carried_amount: number
        no_charge_until: string | null
        saved_benefit_months: number
        cancel_at_period_end: boolean
        plan_renews_at?: string | null
        renewal_amount?: number | null
        pending_plan_code: string | null
      } | null
      banners: Array<{ type: string; lesson_ids?: number[]; past_due_until?: string; amount?: number }>
    }

export type BillingInvoice = {
  id: number
  kind: string
  plan_code: string
  plan_name: string
  plan_amount: number
  overage_count: number
  overage_amount: number
  carried_amount: number
  total_amount: number
  status: string
  paid_at: string | null
  receipt_url: string | null
  refundable: boolean
  refund_amount: number | null
  includes_upgrade?: boolean
  refund_block_reason: string | null
  locked_students: Array<{ id: number; name: string }>
  refund_status: 'REQUESTED' | 'DONE' | 'FAILED' | null
  refunded_amount: number | null
  refunded_at: string | null
  refund_failure_reason: string | null
}

export type PlanPreview =
  | {
      direction: 'UP'
      plan_code: string
      plan_name: string
      cycle: 'MONTH' | 'YEAR'
      charge_amount: number
      credit_amount: number
      catalog_amount: number
      recurring_amount: number
      remaining_days: number
      period_days: number
      new_monthly_price: number
      unlock_count: number
      renews_at?: string | null
    }
  | {
      direction: 'DOWN'
      plan_code: string
      plan_name: string
      cycle: 'MONTH' | 'YEAR'
      catalog_amount: number
      recurring_amount: number
      effective_at: string
      new_monthly_price: number
      locked_students: Array<{ id: number; name: string }>
    }

export type BillingPlans = {
  plans: Array<{
    code: string
    name: string
    student_limit: number | null
    included_messages: number
    monthly_price: number
    overage_unit_price: number
    overage_cap_messages: number
  }>
  current_plan_code: string
  recommended_plan_code: string
}

export const billingService = {
  async grantNotice() {
    const { data } = await axiosInstance.get<Envelope<{ notice: GrantNotice | null }>>(
      '/billing/grant-notice',
    )
    return data.data.notice
  },

  async markGrantNoticeSeen() {
    const { data } = await axiosInstance.post<Envelope<{ seen: boolean }>>('/billing/grant-notice/seen')
    return data.data
  },

  async me() {
    const { data } = await axiosInstance.get<Envelope<BillingMe>>('/billing/me')
    return data.data
  },

  async plans() {
    const { data } = await axiosInstance.get<Envelope<BillingPlans>>('/billing/plans')
    return data.data
  },

  async registerCard(authKey: string, customerKey: string, mode: 'add' | 'replace' = 'replace') {
    const { data } = await axiosInstance.post<
      Envelope<{ card: { id: number; company: string; last4: string; is_default: boolean } }>
    >('/billing/card', { auth_key: authKey, customer_key: customerKey, mode })
    return data.data
  },

  async setDefaultCard(cardId: number) {
    const { data } = await axiosInstance.post<
      Envelope<{ card: { id: number; company: string; last4: string; is_default: boolean } }>
    >(`/billing/cards/${cardId}/default`)
    return data.data
  },

  async deleteStoredCard(cardId: number) {
    const { data } = await axiosInstance.delete<Envelope<{ deleted: boolean }>>(`/billing/cards/${cardId}`)
    return data.data
  },

  async deleteCard() {
    const { data } = await axiosInstance.delete<Envelope<{ card: null }>>('/billing/card')
    return data.data
  },

  async retryPastDue() {
    const { data } = await axiosInstance.post<Envelope<BillingMe>>('/billing/retry')
    return data.data
  },

  async createOrder(planCode: string) {
    const { data } = await axiosInstance.post<
      Envelope<{
        order_id: string
        amount: number
        order_name: string
        customer_key: string
        plan_code: string
        plan_name: string
      }>
    >('/billing/orders', { plan_code: planCode, agreed: true })
    return data.data
  },

  async createTestOrder() {
    const { data } = await axiosInstance.post<
      Envelope<{
        order_id: string
        amount: number
        order_name: string
        customer_key: string
      }>
    >('/billing/orders/test', { agreed: true })
    return data.data
  },

  async startOneTimeBenefit(planCode: string) {
    const { data } = await axiosInstance.post<Envelope<BillingMe>>('/billing/benefits/start', {
      plan_code: planCode,
      agreed: true,
    })
    return data.data
  },

  async confirmOrder(paymentKey: string, orderId: string, amount: number) {
    const { data } = await axiosInstance.post<Envelope<BillingMe>>('/billing/orders/confirm', {
      payment_key: paymentKey,
      order_id: orderId,
      amount,
    })
    return data.data
  },

  async subscribe(planCode: string, cycle: 'MONTH' | 'YEAR' = 'MONTH') {
    const { data } = await axiosInstance.post<Envelope<BillingMe>>('/billing/subscribe', {
      plan_code: planCode,
      cycle,
      agreed: true,
    })
    return data.data
  },

  async redeemBenefit(code: string, planCode?: string) {
    const { data } = await axiosInstance.post<Envelope<BillingMe>>('/billing/benefits', {
      code,
      plan_code: planCode,
    })
    return data.data
  },

  async clearBenefit() {
    const { data } = await axiosInstance.delete<Envelope<{ cleared: boolean }>>('/billing/benefits')
    return data.data
  },

  async invoices(before?: number) {
    const { data } = await axiosInstance.get<Envelope<{ invoices: BillingInvoice[]; next_cursor: number | null }>>(
      '/billing/invoices',
      { params: before != null ? { before } : undefined },
    )
    return data.data
  },

  async refundInvoice(invoiceId: number) {
    const { data } = await axiosInstance.post<Envelope<BillingMe>>(`/billing/invoices/${invoiceId}/refund`)
    return data.data
  },

  async previewPlanChange(planCode: string, cycle: 'MONTH' | 'YEAR' = 'MONTH') {
    const { data } = await axiosInstance.post<Envelope<PlanPreview>>('/billing/plan-change/preview', {
      plan_code: planCode,
      cycle,
    })
    return data.data
  },

  async changePlan(planCode: string, cycle: 'MONTH' | 'YEAR' = 'MONTH') {
    const { data } = await axiosInstance.post<Envelope<BillingMe>>('/billing/plan-change', {
      plan_code: planCode,
      cycle,
      agreed: true,
    })
    return data.data
  },

  async cancelPlanChange() {
    const { data } = await axiosInstance.delete<Envelope<BillingMe>>('/billing/plan-change')
    return data.data
  },

  async scheduleCancel() {
    const { data } = await axiosInstance.post<Envelope<BillingMe>>('/billing/cancel')
    return data.data
  },

  async undoCancel() {
    const { data } = await axiosInstance.delete<Envelope<BillingMe>>('/billing/cancel')
    return data.data
  },

  async setOverage(enabled: boolean, agreed?: boolean) {
    const { data } = await axiosInstance.put<Envelope<BillingMe>>('/billing/overage', {
      enabled,
      agreed,
    })
    return data.data
  },
}
