'use client'

import { useState, type ReactNode } from 'react'
import {
  MobileBadge,
  MobileIconButton,
  MobileMenuSheet,
  MobileNotice,
  MobileProgress,
  MobileSmallButton,
  MobileTextButton,
  MobileToggle,
} from '@/components/mobile/MobileKit'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { moneyLabel, planMessageRemaining, resetDayLabel, type EnforcedBilling } from '@/lib/billingView'
import { httpsUrlOrNull } from '@/lib/safeHttpsUrl'
import type { BillingInvoice } from '@/services/billing'
import type { User } from '@/types/user'
import {
  freeUntilLabel,
  invoiceDateLabel,
  invoiceStatusLabel,
  invoiceTitle,
  messageUsage,
  nextPayLine,
  overageSummary,
  pastDueLines,
  planChips,
  studentUsage,
} from '../../_lib/meBilling'
import { MeRow, MeSection } from './MobileMeParts'
import * as styles from './MobileMe.css'

type Tone = 'brand' | 'success' | 'warning' | 'error'

export interface MobileBillingSlot {
  billingOff: boolean
  /** 요금제와 결제 수단 사이에 넣을 구역 */
  between: ReactNode
}

interface Card {
  id: number
  company: string
  last4: string
  is_default: boolean
}

interface Props extends MobileBillingSlot {
  user: User
  enforced: EnforcedBilling | null
  invoices: BillingInvoice[]
  cards: Card[]
  busy: boolean
  pendingPlan: string | null
  canCancel: boolean
  scheduledCancel: boolean
  hasOlder?: boolean
  loadingOlder?: boolean
  onLoadOlder?: () => void
  onChangePlan: () => void
  onCancel: () => void
  onCancelNow: () => void
  onRetry: () => void
  onChangeCard: () => void
  onToggleOverage: () => void
  onAddCard: () => void
  onMakeDefault: (id: number) => void
  onDeleteCard: (id: number) => void
  onRefund: (row: BillingInvoice) => void
}

const CHIP_TONE: Record<string, Tone> = {
  '자동 갱신': 'success',
  '해지 예약': 'warning',
  '결제 대기': 'error',
  무료: 'brand',
}

const count = (value: number) => value.toLocaleString('ko-KR')

/** "다음 결제 2027년 1월 8일 · ₩9,900" → "다음 결제 2027년 1월 8일, 9,900원" */
function payLine(me: EnforcedBilling): string {
  return nextPayLine(me).replace(/ · ₩([\d,]+)/, ', $1원')
}

export default function MobileMeBilling(props: Props) {
  const { user, enforced, invoices, cards, busy, between } = props
  const [menuId, setMenuId] = useState<number | null>(null)

  if (!enforced) {
    return (
      <>
        <MeSection
          title="요금제, 사용량"
          gap="lg"
          stacked
          action={
            <MobileSmallButton tone="soft" compact disabled>
              요금제 변경
            </MobileSmallButton>
          }
        >
          {props.billingOff ? (
            <div className={styles.planBox}>
              <p className={styles.planName}>테스터</p>
              <p className={styles.sub}>지금은 요금제와 결제를 쓰지 않는 계정이에요.</p>
            </div>
          ) : null}
        </MeSection>
        {between}
      </>
    )
  }

  const usage = messageUsage(enforced)
  const students = studentUsage(enforced)
  const overage = overageSummary(enforced)
  const left = planMessageRemaining(enforced)
  const freeUntil = freeUntilLabel(enforced)
  const pastDue = enforced.status === 'PAST_DUE'
  const next = pastDue ? '' : payLine(enforced)
  const benefit = enforced.pending_benefit
  const { limit, count: studentCount } = enforced.students
  const menuCard = cards.find((card) => card.id === menuId) ?? null

  return (
    <>
      <MeSection
        title="요금제, 사용량"
        gap="lg"
        stacked
        action={
          <div className={styles.buttonRow}>
            <MobileSmallButton tone="soft" compact disabled={busy} onClick={props.onChangePlan}>
              요금제 변경
            </MobileSmallButton>
            {props.canCancel && (enforced.status !== 'FREE' || props.scheduledCancel) ? (
              <MobileSmallButton tone="gray" compact disabled={busy} onClick={props.onCancel}>
                {props.scheduledCancel ? '해지 취소' : '구독 해지'}
              </MobileSmallButton>
            ) : null}
          </div>
        }
      >
        <div className={styles.planBox}>
          <div className={styles.planLine}>
            <p className={styles.planName}>{enforced.plan.name}</p>
            {planChips(enforced).map((chip) => (
              <MobileBadge key={chip} tone={CHIP_TONE[chip]}>
                {chip}
              </MobileBadge>
            ))}
            {props.pendingPlan ? <MobileBadge tone="brand">다음 결제일부터 {props.pendingPlan}</MobileBadge> : null}
          </div>
          {freeUntil ? <p className={styles.sub}>{freeUntil}</p> : null}
          {benefit ? (
            <p className={styles.sub}>
              {enforced.card
                ? `무료 ${benefit.months}개월이 대기 중이에요. 요금제를 고르면 시작돼요.`
                : `무료 ${benefit.months}개월이 대기 중이에요. 카드를 등록하고 요금제를 고르면 시작돼요.`}
            </p>
          ) : null}
          {next ? <p className={styles.sub}>{next}</p> : null}
        </div>

        {pastDue ? (
          <MobileNotice title="결제가 되지 않았어요">
            {pastDueLines(enforced)
              .filter((text) => text !== '결제가 되지 않았어요.')
              .map((text) => (
                <p key={text}>{text}</p>
              ))}
            <div className={styles.dueActions}>
              <MobileSmallButton compact disabled={busy || !enforced.card} onClick={props.onRetry}>
                다시 결제
              </MobileSmallButton>
              <MobileSmallButton tone="outline" compact disabled={busy} onClick={props.onChangeCard}>
                카드 바꾸기
              </MobileSmallButton>
              <MobileSmallButton tone="danger" compact disabled={busy} onClick={props.onCancelNow}>
                해지하기
              </MobileSmallButton>
            </div>
          </MobileNotice>
        ) : null}

        <Usage
          label="이번 달 알림톡"
          value={usage.ratio ? `${usage.ratio.replace('/', ' / ')}통 사용` : '제한 없음'}
          percent={usage.percent}
        >
          {left == null ? null : <p className={styles.caption}>{count(left)}통 남았어요.</p>}
          {enforced.billing_cycle === 'YEAR' ? (
            <p className={styles.caption}>{resetDayLabel(enforced.messages.resets_at)}에 알림톡이 다시 채워져요.</p>
          ) : null}
        </Usage>

        <Usage
          label="학생"
          value={limit == null ? `${students.left} 등록` : `${count(studentCount)} / ${count(limit)}명 등록`}
          percent={students.percent}
        >
          <p className={styles.caption}>
            {limit == null ? '제한 없이 등록할 수 있어요.' : `${count(Math.max(0, limit - studentCount))}명 더 등록할 수 있어요.`}
          </p>
        </Usage>

        <div className={styles.item} data-wide="true">
          <div className={styles.itemValue}>
            <p className={styles.itemTitle}>초과 사용</p>
            <p className={styles.caption}>{overage.usage}</p>
            <p className={styles.caption}>{overage.policy}</p>
            {enforced.messages.overage_available ? null : <p className={styles.caption}>지금은 켤 수 없어요.</p>}
          </div>
          <MobileToggle
            on={Boolean(enforced.messages.overage_enabled)}
            label="초과 사용"
            disabled={!enforced.messages.overage_available || busy}
            onChange={props.onToggleOverage}
          />
        </div>
      </MeSection>

      {between}

      <MeSection
        title="결제 수단"
        gap="md"
        action={
          <MobileSmallButton tone="gray" compact disabled={busy} aria-label="결제 수단 추가" onClick={props.onAddCard}>
            추가
          </MobileSmallButton>
        }
      >
        {cards.length === 0 ? <p className={styles.emptyLine}>등록한 카드가 없어요.</p> : null}
        {cards.map((card) => (
          <div key={card.id} className={styles.card}>
            <MobileIcon name="credit-card" size={24} />
            <div className={styles.cardCopy}>
              <span>{card.company}</span>
              <span className={styles.caption}>{`···· ${card.last4}`}</span>
            </div>
            {card.is_default ? (
              <span className={styles.brandText}>기본 결제 수단</span>
            ) : (
              <MobileTextButton disabled={busy} onClick={() => props.onMakeDefault(card.id)}>
                기본으로
              </MobileTextButton>
            )}
            {!card.is_default || enforced.status === 'FREE' ? (
              <span className={styles.cardMore}>
                <MobileIconButton
                  icon="more"
                  label={`${card.company} ${card.last4} 메뉴`}
                  aria-haspopup="dialog"
                  onClick={() => setMenuId(card.id)}
                />
              </span>
            ) : null}
          </div>
        ))}
      </MeSection>

      <MeSection title="결제 정보">
        <MeRow label="결제 이메일" hint="영수증과 결제 안내가 이 주소로 보내져요.">
          {user.email}
        </MeRow>
        <MeRow label="이름">{user.name}</MeRow>
      </MeSection>

      <MeSection title="거래 내역" gap="lg">
        {invoices.length === 0 ? (
          <p className={styles.emptyLine}>아직 거래 내역이 없어요.</p>
        ) : (
          <div className={styles.invoices}>
            {invoices.map((row) => (
              <Invoice key={row.id} row={row} busy={busy} onRefund={() => props.onRefund(row)} />
            ))}
          </div>
        )}
        {invoices.length > 0 && props.hasOlder ? (
          <MobileSmallButton tone="gray" full disabled={props.loadingOlder} onClick={props.onLoadOlder}>
            {props.loadingOlder ? '불러오는 중…' : '이전 결제 보기'}
          </MobileSmallButton>
        ) : null}
      </MeSection>

      <MobileMenuSheet
        open={menuCard != null}
        title={menuCard ? `${menuCard.company} ${menuCard.last4}` : ''}
        onClose={() => setMenuId(null)}
        items={
          menuCard
            ? [{ label: '카드 삭제', danger: true, disabled: busy, onSelect: () => props.onDeleteCard(menuCard.id) }]
            : []
        }
      />
    </>
  )
}

function Usage({ label, value, percent, children }: { label: string; value: string; percent: number; children?: ReactNode }) {
  return (
    <div className={styles.usage} role="group" aria-label={label}>
      <div className={styles.usageHead}>
        <p className={styles.usageLabel}>{label}</p>
        <p className={styles.usageValue}>{value}</p>
      </div>
      <MobileProgress percent={percent} />
      {children}
    </div>
  )
}

function statusView(row: BillingInvoice): { label: string; tone?: Tone } {
  const { label, failed } = invoiceStatusLabel(row)
  if (failed) return { label, tone: 'error' }
  if (row.refund_status === 'REQUESTED' || row.status === 'PENDING') return { label, tone: 'warning' }
  if (row.status === 'PAID') return { label: '결제 완료', tone: 'success' }
  return { label }
}

function Invoice({ row, busy, onRefund }: { row: BillingInvoice; busy: boolean; onRefund: () => void }) {
  const status = statusView(row)
  const date = invoiceDateLabel(row.paid_at)
  const extra = row.overage_amount + row.carried_amount
  const receipt = httpsUrlOrNull(row.receipt_url)
  const notes = [
    row.plan_amount > 0 && extra > 0 ? `구독료 ${moneyLabel(row.plan_amount)} + 초과 ${moneyLabel(extra)}` : null,
    row.refund_status === 'DONE' && row.refunded_amount != null
      ? `${moneyLabel(row.refunded_amount)} 환불 · ${invoiceDateLabel(row.refunded_at)}`
      : row.refund_status === 'FAILED' && row.refund_failure_reason
        ? `환불 실패 · ${row.refund_failure_reason}`
        : null,
    row.kind === 'SUBSCRIPTION' && row.status === 'PAID' && row.refund_block_reason ? row.refund_block_reason : null,
  ].filter((note): note is string => Boolean(note))

  return (
    <div className={styles.invoice}>
      <div className={styles.invoiceTop}>
        <span className={styles.invoiceName}>{invoiceTitle(row)}</span>
        <span className={styles.invoiceStatus} data-tone={status.tone}>
          <span className={styles.dot} aria-hidden />
          {status.label}
        </span>
      </div>
      <div className={styles.invoiceMeta}>
        {date ? <span className={styles.invoiceCell}>{date}</span> : null}
        <span className={styles.invoiceCell}>{moneyLabel(row.total_amount)}</span>
        {receipt ? (
          <a className={styles.receipt} href={receipt} target="_blank" rel="noreferrer">
            영수증
            <MobileIcon name="chevron-right-brand" size={16} />
          </a>
        ) : null}
      </div>
      {notes.length > 0 || row.refundable ? (
        <div className={styles.invoiceExtra}>
          <div className={styles.notes}>
            {notes.map((note) => (
              <p key={note} className={styles.caption}>
                {note}
              </p>
            ))}
          </div>
          {row.refundable ? (
            <MobileSmallButton tone="gray" compact disabled={busy} onClick={onRefund}>
              환불 받기
            </MobileSmallButton>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
