'use client'

import Link from 'next/link'
import { MobileBadge, MobileCheck, MobileNotice, MobileProgress, MobileSmallButton, MobileTextButton } from '@/components/mobile/MobileKit'
import { MobileActions, MobileButton, MobileSheet } from '@/components/mobile/MobileUi'
import * as kit from '@/components/mobile/MobileKit.css'
import { moneyLabel } from '@/lib/billingView'
import type { BillingPlans } from '@/services/billing'
import * as styles from './MobileMe.css'

type Cycle = 'month' | 'year'
type PlanRow = BillingPlans['plans'][number]

export interface MobilePlanCard {
  plan: PlanRow
  current: boolean
  recommended: boolean
  price: number
  perMonth: number | null
  actionLabel: string
  tone: 'primary' | 'soft' | 'gray'
  disabled: boolean
  onChoose: () => void
}

export interface MobileCheckout {
  plan: PlanRow
  monthly: number
  yearly: number
  lockedCycle: Cycle | null
  coupon: { value: string; months: number | null; onChange: (value: string) => void; onApply: () => void } | null
  lines: Array<{ label: string; value: string }>
  today: number
  notices: string[]
  consent: string
  agreed: boolean
  onAgree: (agreed: boolean) => void
  onBack: () => void
  onPay: () => void
}

const CYCLES: Array<{ id: Cycle; label: string }> = [
  { id: 'month', label: '월간 결제' },
  { id: 'year', label: '연간 결제' },
]

const studentText = (plan: PlanRow) =>
  plan.student_limit == null ? '학생 제한 없음' : `학생 ${plan.student_limit.toLocaleString('ko-KR')}명`
const messageText = (plan: PlanRow) => `알림톡 월 ${plan.included_messages.toLocaleString('ko-KR')}통`

export default function MobilePlanSheet({
  open,
  busy,
  cycle,
  onCycle,
  onClose,
  message,
  locked,
  cards,
  usage,
  footNote,
  checkout,
}: {
  open: boolean
  busy: boolean
  cycle: Cycle
  onCycle: (cycle: Cycle) => void
  onClose: () => void
  message: string | null
  locked: string | null
  cards: MobilePlanCard[]
  usage: { students: string; messages: string; percent: number }
  footNote: string
  checkout: MobileCheckout | null
}) {
  if (checkout) {
    const { plan, coupon } = checkout
    return (
      <MobileSheet
        key="checkout"
        open={open}
        onClose={onClose}
        label="결제하기"
        title="결제하기"
        footer={
          <MobileActions>
            <MobileButton tone="gray" onClick={checkout.onBack}>
              이전
            </MobileButton>
            <MobileButton disabled={busy || !checkout.agreed} onClick={checkout.onPay}>
              결제하기
            </MobileButton>
          </MobileActions>
        }
      >
        <div className={styles.checkout}>
          <section className={kit.group}>
            <h3 className={kit.groupLabel}>선택한 요금제</h3>
            <div className={styles.selected}>
              <div className={styles.itemValue}>
                <p className={styles.planName}>{plan.name}</p>
                <p className={styles.sub}>
                  {studentText(plan)}, {messageText(plan)}
                </p>
              </div>
              <MobileTextButton onClick={checkout.onBack}>요금제 변경</MobileTextButton>
            </div>
          </section>

          <section className={kit.group}>
            <h3 className={kit.groupLabel}>결제 주기</h3>
            <div className={kit.cardGrid} role="radiogroup" aria-label="결제 주기">
              {CYCLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={cycle === item.id}
                  className={styles.cycle}
                  disabled={busy || checkout.lockedCycle === item.id}
                  onClick={() => onCycle(item.id)}
                >
                  <span className={styles.cycleName}>{item.label}</span>
                  <span className={styles.sub}>
                    {item.id === 'year' ? `${moneyLabel(checkout.yearly)} / 년` : `${moneyLabel(checkout.monthly)} / 월`}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {coupon ? (
            <section className={kit.group}>
              <h3 className={kit.groupLabel}>쿠폰 코드</h3>
              {coupon.months != null ? (
                <MobileNotice tone="brand">
                  {`대기 중인 혜택은 ${coupon.months}개월이에요. 결제하면 고른 요금제를 바로 쓰고, 그 개월은 청구되지 않아요.`}
                </MobileNotice>
              ) : null}
              <div className={styles.codeRow}>
                <input
                  className={kit.input}
                  aria-label="쿠폰 코드"
                  value={coupon.value}
                  onChange={(event) => coupon.onChange(event.target.value)}
                  placeholder="쿠폰 코드를 입력하세요"
                />
                <MobileSmallButton tone="gray" disabled={busy} onClick={coupon.onApply}>
                  적용
                </MobileSmallButton>
              </div>
              <p className={styles.caption}>
                코드를 적용하면 그 개월 동안은 고른 요금제를 바로 쓰고 요금은 청구되지 않아요. 끝난 뒤에 고른 주기로 결제돼요.
              </p>
            </section>
          ) : null}

          <section className={kit.group}>
            <h3 className={kit.groupLabel}>결제 수단</h3>
            <div className={styles.method}>
              <span className={kit.radio} data-on="true" aria-hidden />
              일반결제
            </div>
          </section>

          <section className={kit.group}>
            <h3 className={kit.groupLabel}>결제 금액</h3>
            <div className={styles.summary}>
              {checkout.lines.map((line) => (
                <div key={line.label} className={styles.summaryLine}>
                  <span>{line.label}</span>
                  <span>{line.value}</span>
                </div>
              ))}
              <div className={styles.summaryTotal}>
                <span>오늘 결제 금액</span>
                <span className={styles.priceNum}>{moneyLabel(checkout.today)}</span>
              </div>
            </div>
            <div className={styles.notes}>
              {checkout.notices.map((line) => (
                <p key={line} className={styles.caption}>
                  {line}
                </p>
              ))}
            </div>
          </section>

          <div className={styles.agree}>
            <button
              type="button"
              role="checkbox"
              aria-checked={checkout.agreed}
              aria-labelledby="mobile-plan-consent"
              className={styles.agreeBox}
              onClick={() => checkout.onAgree(!checkout.agreed)}
            >
              <MobileCheck on={checkout.agreed} />
            </button>
            <p
              id="mobile-plan-consent"
              className={styles.agreeText}
              onClick={(event) => {
                if (!(event.target as HTMLElement).closest('a')) checkout.onAgree(!checkout.agreed)
              }}
            >
              {checkout.consent}{' '}
              <Link href="/terms" className={styles.link}>
                이용약관
              </Link>
              {' · '}
              <Link href="/refund" className={styles.link}>
                환불 규정
              </Link>
            </p>
          </div>
        </div>
      </MobileSheet>
    )
  }

  return (
    <MobileSheet key="plans" open={open} onClose={onClose} label="요금제" title="요금제" subtitle="학원 강사를 위한 플랫폼 클랫" gap="md">
      <div className={styles.segment} role="tablist" aria-label="결제 주기">
        {CYCLES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={cycle === item.id}
            className={styles.segmentItem}
            onClick={() => onCycle(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {locked ? <MobileNotice tone="gray">{locked}</MobileNotice> : null}
      {message ? <p className={kit.empty}>{message}</p> : null}
      {cards.length > 0 ? (
        <div className={styles.planList}>
          {cards.map((card) => (
            <article key={card.plan.code} className={styles.planCard} data-on={card.recommended} aria-label={card.plan.name}>
              <div className={styles.planCardHead}>
                <div className={styles.planLine}>
                  <h3 className={styles.planName}>{card.plan.name}</h3>
                  {card.current ? <MobileBadge tone="success">이용 중</MobileBadge> : null}
                  {card.recommended ? <MobileBadge tone="brand">추천</MobileBadge> : null}
                </div>
                <div className={styles.price}>
                  <p className={styles.priceNum}>
                    {card.price.toLocaleString('ko-KR')}
                    <span className={styles.priceUnit}>{cycle === 'year' ? '원 / 년' : '원 / 월'}</span>
                  </p>
                  {card.perMonth != null ? <p className={styles.caption}>월 환산 {moneyLabel(card.perMonth)}</p> : null}
                </div>
              </div>
              <ul className={styles.features}>
                <li>{studentText(card.plan)}</li>
                <li>{messageText(card.plan)}</li>
                <li className={styles.featureMuted}>초과 알림톡 통당 {moneyLabel(card.plan.overage_unit_price)}</li>
              </ul>
              {card.current ? (
                <div className={styles.planUsage}>
                  <p className={styles.itemTitle}>지금 사용량</p>
                  <p className={styles.sub}>
                    {usage.students}, {usage.messages}
                  </p>
                  <MobileProgress percent={usage.percent} />
                </div>
              ) : null}
              <MobileSmallButton tone={card.tone} full disabled={card.disabled} onClick={card.onChoose}>
                {card.actionLabel}
              </MobileSmallButton>
            </article>
          ))}
        </div>
      ) : null}
      <div className={styles.foot}>
        <Link href="/help" className={styles.helpLink}>
          결제 관련 도움말 ›
        </Link>
        <p className={styles.caption}>{footNote}</p>
      </div>
    </MobileSheet>
  )
}
