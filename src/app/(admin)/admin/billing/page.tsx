'use client'

import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import Button from '@/components/common/Button'
import Input from '@/components/common/Input'
import Text from '@/components/common/Text'
import Dropdown from '@/components/common/Dropdown'
import ConfirmModal from '@/components/common/ConfirmModal/ConfirmModal'
import { AdminHeader } from '../_components/AdminUi'
import { admin, adminErrorMessage } from '@/services/admin'
import useToast from '@/hooks/useToast'
import { formatMd, formatMdHm } from '../_lib/format'
import * as styles from '../admin.css'

function ReviewTeacher({
  email,
  name,
  rows,
}: {
  email: string
  name: string
  rows: Array<{ user_id: number; email: string }>
}) {
  const userId = rows.find((row) => row.email === email)?.user_id
  const label = (
    <>
      {name}
      {email ? <span className={styles.mutedInline}> · {email}</span> : null}
    </>
  )
  if (!userId) return label
  return (
    <Link href={`/admin/users/${userId}`} className={styles.nameLink}>
      {label}
    </Link>
  )
}

function won(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`
}

function parseMonths(raw: string): number | null {
  const months = Number(raw)
  if (!Number.isInteger(months) || months < 1 || months > 36) return null
  return months
}

function parseCount(raw: string): number | null {
  const count = Number(raw)
  if (!Number.isInteger(count) || count < 1 || count > 100) return null
  return count
}

export default function AdminBillingPage() {
  const queryClient = useQueryClient()
  const { success, error } = useToast()
  const [q, setQ] = useState('')
  const [search, setSearch] = useState('')
  const [codeMonths, setCodeMonths] = useState('1')
  const [codeCount, setCodeCount] = useState('1')
  const [benefitMonths, setBenefitMonths] = useState('1')
  const [busy, setBusy] = useState(false)
  const [confirm, setConfirm] = useState<'on' | 'off' | null>(null)
  const [latestCodes, setLatestCodes] = useState<string[]>([])
  const [refundInvoiceId, setRefundInvoiceId] = useState<number | null>(null)
  const [refundAmount, setRefundAmount] = useState('')
  const [refundReason, setRefundReason] = useState('')
  const [refundAfter, setRefundAfter] = useState<'KEEP' | 'FREE' | 'REVERT_PLAN'>('FREE')
  const [refundName, setRefundName] = useState('')
  const [refundAsk, setRefundAsk] = useState(false)
  const [timelineUserId, setTimelineUserId] = useState<number | null>(null)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [benefitAsk, setBenefitAsk] = useState<number[] | null>(null)
  const [earlyAsk, setEarlyAsk] = useState<{ userId: number; name: string; on: boolean } | null>(null)
  const [exemptAsk, setExemptAsk] = useState<{ userId: number; name: string; on: boolean } | null>(null)

  const precheckQuery = useQuery({
    queryKey: ['admin', 'billing', 'precheck', search],
    queryFn: () => admin.billingPrecheck(search),
    refetchOnWindowFocus: false,
  })
  const codesQuery = useQuery({
    queryKey: ['admin', 'billing', 'codes'],
    queryFn: () => admin.listBenefitCodes(),
    refetchOnWindowFocus: false,
  })
  const salesQuery = useQuery({
    queryKey: ['admin', 'billing', 'sales'],
    queryFn: () => admin.billingSales(),
    refetchOnWindowFocus: false,
  })
  const refundsQuery = useQuery({
    queryKey: ['admin', 'billing', 'refunds'],
    queryFn: () => admin.billingRefunds(),
    refetchOnWindowFocus: false,
  })
  const reviewQuery = useQuery({
    queryKey: ['admin', 'billing', 'review'],
    queryFn: () => admin.billingReview(),
    refetchOnWindowFocus: false,
  })
  const timelineQuery = useQuery({
    queryKey: ['admin', 'billing', 'timeline', timelineUserId],
    queryFn: () => admin.billingTimeline(timelineUserId ?? 0),
    enabled: timelineUserId != null,
    refetchOnWindowFocus: false,
  })

  const refresh = async () => {
    await queryClient.invalidateQueries({ queryKey: ['admin', 'billing'] })
  }

  const run = async (work: () => Promise<void>) => {
    setBusy(true)
    try {
      await work()
      await refresh()
    } catch (err) {
      error(adminErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const applySwitch = (enforced: boolean) => {
    setConfirm(null)
    void run(async () => {
      await admin.setBillingEnforced(enforced)
      success(enforced ? '전체 선생님에게 한도를 적용했습니다.' : '한도 적용을 껐습니다.')
    })
  }

  const submitCode = (event: FormEvent) => {
    event.preventDefault()
    const months = parseMonths(codeMonths)
    if (months == null) {
      error('개월 수는 1부터 36까지입니다.')
      return
    }
    const count = parseCount(codeCount)
    if (count == null) {
      error('코드 개수는 1부터 100까지입니다.')
      return
    }
    void run(async () => {
      const created = await admin.createBenefitCode({ plan_code: 'ANY', months, count })
      const codes = (created.items?.length ? created.items : [created]).map((row) => row.code)
      setLatestCodes(codes)
      success(codes.length === 1 ? `코드 ${codes[0]}를 만들었습니다.` : `코드 ${codes.length}개를 만들었습니다.`)
    })
  }

  const giveBenefits = (userIds: number[]) => {
    const months = parseMonths(benefitMonths)
    if (months == null) {
      error('개월 수는 1부터 36까지입니다.')
      return
    }
    if (userIds.length === 0) {
      error('혜택을 넣을 선생님을 골라 주세요.')
      return
    }
    if (userIds.length > 200) {
      error('한 번에 200명까지입니다.')
      return
    }
    void run(async () => {
      const result = await admin.applyBillingBenefits({
        user_ids: userIds,
        plan_code: 'ANY',
        months,
      })
      const applied = new Set(result.applied.map((row) => row.user_id))
      setSelectedIds((current) => current.filter((id) => !applied.has(id)))
      if (result.applied.length > 0) {
        success(
          `${result.applied.length}명에게 ${months}개월 혜택을 넣었습니다. 무료이면 카드를 등록하고 요금제를 고를 때 적용됩니다.`,
        )
      }
      if (result.failed.length > 0) {
        const shown = result.failed
          .slice(0, 5)
          .map((row) => `${row.name || '이름 없음'}: ${row.message}`)
          .join(' ')
        const rest = result.failed.length > 5 ? ` 외 ${result.failed.length - 5}명` : ''
        error(`${result.failed.length}명은 넣지 못했습니다. ${shown}${rest}`)
      }
    })
  }

  const toggleSelected = (userId: number) => {
    setSelectedIds((current) =>
      current.includes(userId) ? current.filter((id) => id !== userId) : [...current, userId],
    )
  }

  const data = precheckQuery.data
  const rows = data?.rows ?? []
  const visibleIds = rows.map((row) => row.user_id)
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id))
  const benefitNames = (benefitAsk ?? []).map(
    (id) => rows.find((row) => row.user_id === id)?.name ?? `계정 ${id}`,
  )
  const enforced = data?.enforced ?? false
  const sales = salesQuery.data
  const codeItems = [...(codesQuery.data?.items ?? [])].sort((a, b) => {
    const used = Number(Boolean(a.used_by_name)) - Number(Boolean(b.used_by_name))
    if (used !== 0) return used
    return b.id - a.id
  })

  useEffect(() => {
    if (window.location.hash !== '#review') return
    document.getElementById('review')?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [reviewQuery.data])

  return (
    <div className={styles.stack}>
      <AdminHeader
        title="요금제"
        subtitle="선생님은 요금제를 고르고 카드를 등록한 뒤 결제합니다. 무료 기간은 코드나 직접 입력으로 결제만 미룹니다."
      />

      <section id="review" className={`${styles.card} ${styles.scrollAnchor}`}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>확인 필요</h2>
        </div>
        {reviewQuery.isLoading ? (
          <p className={styles.loading}>확인이 필요한 결제를 불러오는 중…</p>
        ) : (reviewQuery.data?.items.length ?? 0) === 0 ? (
          <p className={styles.empty}>확인이 필요한 결제나 환불이 없습니다.</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>시각</th>
                  <th className={styles.th}>구분</th>
                  <th className={styles.th}>선생님</th>
                  <th className={styles.th}>금액</th>
                  <th className={styles.th}>이유</th>
                </tr>
              </thead>
              <tbody>
                {reviewQuery.data?.items.map((item, index) => (
                  <tr key={`${item.at}-${item.kind}-${index}`}>
                    <td className={styles.td}>{formatMdHm(item.at)}</td>
                    <td className={styles.td}>{item.kind}</td>
                    <td className={styles.td}>
                      <ReviewTeacher email={item.email} name={item.name} rows={data?.rows ?? []} />
                    </td>
                    <td className={styles.td}>{item.amount == null ? '-' : won(item.amount)}</td>
                    <td className={styles.td}>{item.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>매출</h2>
        </div>
        <div className={styles.formBody}>
          {salesQuery.isLoading ? (
            <p className={styles.loading}>매출을 불러오는 중…</p>
          ) : salesQuery.isError ? (
            <p className={styles.loading}>{adminErrorMessage(salesQuery.error)}</p>
          ) : (
            <Text variant="bodyMd" color="gray700" as="p">
              이번 달 {won(sales?.month_total ?? 0)} · {sales?.month_count ?? 0}건
              {' · '}
              누적 {won(sales?.all_total ?? 0)} · {sales?.all_count ?? 0}건
            </Text>
          )}
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>결제 내역</h2>
        </div>
        {(sales?.items.length ?? 0) === 0 ? (
          <p className={styles.empty}>아직 결제나 해지가 없습니다.</p>
        ) : (
          <div className={`${styles.tableWrap} ${styles.paymentHistory}`}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={`${styles.th} ${styles.paymentHistoryHead}`}>시각</th>
                  <th className={`${styles.th} ${styles.paymentHistoryHead}`}>구분</th>
                  <th className={`${styles.th} ${styles.paymentHistoryHead}`}>선생님</th>
                  <th className={`${styles.th} ${styles.paymentHistoryHead}`}>금액</th>
                  <th className={`${styles.th} ${styles.paymentHistoryHead}`}>환불</th>
                </tr>
              </thead>
              <tbody>
                {sales?.items.map((item, index) => (
                  <tr key={`${item.at}-${item.kind}-${index}`}>
                    <td className={styles.td}>{formatMdHm(item.at)}</td>
                    <td className={styles.td}>{item.label}</td>
                    <td className={styles.td}>
                      {item.name}
                      {item.email ? <span className={styles.mutedInline}> · {item.email}</span> : null}
                    </td>
                    <td className={styles.td}>{item.amount == null ? '-' : won(item.amount)}</td>
                    <td className={styles.td}>
                      {item.invoice_id != null && item.amount != null && item.amount > 0 ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="danger"
                          disabled={busy}
                          onClick={() => {
                            setRefundInvoiceId(item.invoice_id)
                            setRefundAmount(String(item.amount))
                            setRefundReason('')
                            setRefundAfter('FREE')
                            setRefundName(item.name)
                          }}
                        >
                          환불
                        </Button>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>환불 내역</h2>
        </div>
        {refundInvoiceId == null ? null : (
          <form
            className={styles.formBody}
            onSubmit={(event) => {
              event.preventDefault()
              const amount = Number(refundAmount)
              if (!Number.isInteger(amount) || amount < 1 || refundReason.trim() === '') {
                error('금액과 이유를 적어 주세요.')
                return
              }
              setRefundAsk(true)
            }}
          >
            <Text variant="bodyMd" color="gray700" as="p">
              청구 {refundInvoiceId}
            </Text>
            <div className={styles.formGrid}>
              <label className={styles.field}>
                <Text variant="labelSm" color="gray700" as="span">
                  금액
                </Text>
                <Input value={refundAmount} onChange={(event) => setRefundAmount(event.target.value)} inputMode="numeric" />
              </label>
              <div className={styles.field}>
                <Text variant="labelSm" color="gray700" as="span">
                  환불 후
                </Text>
                <Dropdown
                  fullWidth
                  value={refundAfter}
                  onChange={(value) => setRefundAfter(value as 'KEEP' | 'FREE' | 'REVERT_PLAN')}
                  options={[
                    { value: 'FREE', label: '무료로' },
                    { value: 'KEEP', label: '구독 유지' },
                    { value: 'REVERT_PLAN', label: '이전 요금제' },
                  ]}
                />
              </div>
              <label className={styles.field}>
                <Text variant="labelSm" color="gray700" as="span">
                  이유
                </Text>
                <Input value={refundReason} onChange={(event) => setRefundReason(event.target.value)} />
              </label>
            </div>
            <div className={styles.formActions}>
              <Button type="submit" variant="danger" disabled={busy}>
                환불하기
              </Button>
              <Button type="button" variant="secondary" disabled={busy} onClick={() => setRefundInvoiceId(null)}>
                닫기
              </Button>
            </div>
          </form>
        )}
        {refundsQuery.isLoading ? (
          <p className={styles.loading}>환불을 불러오는 중…</p>
        ) : (refundsQuery.data?.items.length ?? 0) === 0 ? (
          <p className={styles.empty}>환불 내역이 없습니다.</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>시각</th>
                  <th className={styles.th}>상태</th>
                  <th className={styles.th}>선생님</th>
                  <th className={styles.th}>금액</th>
                  <th className={styles.th}>근거</th>
                </tr>
              </thead>
              <tbody>
                {refundsQuery.data?.items.map((row) => (
                  <tr key={row.id}>
                    <td className={styles.td}>{formatMdHm(row.created_at)}</td>
                    <td className={styles.td}>
                      {row.status === 'DONE' ? '완료' : row.status === 'FAILED' ? '실패' : '처리 중'}
                    </td>
                    <td className={styles.td}>
                      {row.name}
                      {row.email ? <span className={styles.mutedInline}> · {row.email}</span> : null}
                    </td>
                    <td className={styles.td}>{won(row.amount)}</td>
                    <td className={styles.td}>
                      {row.reason ?? '-'}
                      {typeof row.messages === 'number' ? ` · 통수 ${row.messages}` : ''}
                      {typeof row.max_students === 'number' ? ` · 학생 ${row.max_students}` : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>무료 혜택 코드</h2>
        </div>
        <form className={styles.formBody} onSubmit={submitCode}>
          <div className={styles.formGrid}>
            <label className={styles.field}>
              <Text variant="labelSm" color="gray700" as="span">
                개월
              </Text>
              <Input value={codeMonths} onChange={(event) => setCodeMonths(event.target.value)} inputMode="numeric" />
            </label>
            <label className={styles.field}>
              <Text variant="labelSm" color="gray700" as="span">
                개수
              </Text>
              <Input value={codeCount} onChange={(event) => setCodeCount(event.target.value)} inputMode="numeric" />
            </label>
          </div>
          <div className={styles.formActions}>
            <Button type="submit" disabled={busy}>
              코드 만들기
            </Button>
            {latestCodes.length > 0 ? (
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  const text = latestCodes.join('\n')
                  void navigator.clipboard.writeText(text).then(
                    () =>
                      success(
                        latestCodes.length === 1
                          ? `코드 ${latestCodes[0]}를 복사했습니다.`
                          : `코드 ${latestCodes.length}개를 복사했습니다.`,
                      ),
                    () => error('코드를 복사하지 못했습니다.'),
                  )
                }}
              >
                {latestCodes.length === 1 ? `${latestCodes[0]} 복사` : `${latestCodes.length}개 복사`}
              </Button>
            ) : (
              <Text variant="bodyMd" color="gray500" as="span">
                한 사람이 쓰면 그 코드는 끝입니다. 요금제와 상관없이, 고른 유료 요금제 그대로 그 개월만 청구하지 않습니다. 한 번에 100개까지 만들 수 있습니다.
              </Text>
            )}
          </div>
          {latestCodes.length > 1 ? (
            <Text variant="bodyMd" color="gray700" as="p">
              {latestCodes.join(' · ')}
            </Text>
          ) : null}
        </form>
        {codesQuery.isLoading ? (
          <p className={styles.loading}>코드를 불러오는 중…</p>
        ) : codesQuery.isError ? (
          <p className={styles.loading}>{adminErrorMessage(codesQuery.error)}</p>
        ) : (codesQuery.data?.items.length ?? 0) === 0 ? (
          <p className={styles.empty}>아직 코드가 없습니다.</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={styles.th}>코드</th>
                  <th className={styles.th}>개월</th>
                  <th className={styles.th}>사용한 사람</th>
                </tr>
              </thead>
              <tbody>
                {codeItems.map((row) => (
                  <tr key={row.id}>
                    <td className={styles.td}>
                      <label className={styles.codeHanded}>
                        <input
                          type="checkbox"
                          className={styles.noticeCheckbox}
                          aria-label={`${row.code} 지급`}
                          checked={row.handed_out === true}
                          disabled={busy}
                          onChange={() => {
                            void run(async () => {
                              await admin.setBenefitCodeHandedOut(row.id, row.handed_out !== true)
                            })
                          }}
                        />
                        {row.code}
                      </label>
                    </td>
                    <td className={styles.td}>{row.months}</td>
                    <td className={styles.td}>{row.used_by_name ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>선생님</h2>
        </div>
        <form
          className={styles.formBody}
          onSubmit={(event) => {
            event.preventDefault()
            setSearch(q.trim())
          }}
        >
          <div className={styles.formGrid}>
            <label className={styles.field}>
              <Text variant="labelSm" color="gray700" as="span">
                개월
              </Text>
              <Input
                value={benefitMonths}
                onChange={(event) => setBenefitMonths(event.target.value)}
                inputMode="numeric"
              />
            </label>
          </div>
          <div className={styles.formActions}>
            <Input value={q} onChange={(event) => setQ(event.target.value)} placeholder="이름 또는 이메일" />
            <Button type="submit" variant="secondary">
              찾기
            </Button>
            <Button
              type="button"
              disabled={busy || selectedIds.length === 0}
              onClick={() => setBenefitAsk(selectedIds)}
            >
              선택한 {selectedIds.length}명에게 넣기
            </Button>
            <Button
              type="button"
              variant="ghost"
              disabled={visibleIds.length === 0}
              onClick={() => setSelectedIds((current) => [...new Set([...current, ...visibleIds])])}
            >
              이 목록 선택
            </Button>
            <Button type="button" variant="ghost" disabled={selectedIds.length === 0} onClick={() => setSelectedIds([])}>
              선택 해제
            </Button>
          </div>
          <Text variant="bodyMd" color="gray500" as="p">
            이용 중이고 카드가 있으면 다음 결제일부터 그 개월만큼 청구하지 않습니다. 이미 무료 개월이 있으면 그 끝이 늘어납니다. 아직 무료이면 요금제를 결제할 때 적용되고, 카드만 등록해서는 시작하지 않습니다.
          </Text>
        </form>
        {precheckQuery.isLoading ? (
          <p className={styles.loading}>선생님 목록을 불러오는 중…</p>
        ) : precheckQuery.isError ? (
          <p className={styles.loading}>{adminErrorMessage(precheckQuery.error)}</p>
        ) : (
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${styles.tableWide}`}>
              <thead>
                <tr>
                  <th className={styles.th}>
                    <input
                      type="checkbox"
                      className={styles.noticeCheckbox}
                      aria-label="이 목록 전체 선택"
                      checked={allVisibleSelected}
                      onChange={() =>
                        setSelectedIds((current) =>
                          allVisibleSelected
                            ? current.filter((id) => !visibleIds.includes(id))
                            : [...new Set([...current, ...visibleIds])],
                        )
                      }
                    />
                  </th>
                  <th className={styles.th}>선생님</th>
                  <th className={styles.th}>현재 요금제</th>
                  <th className={styles.th}>다음 결제일</th>
                  <th className={styles.th}>학생</th>
                  <th className={styles.th}>이번 달 성공</th>
                  <th className={styles.th}>혜택</th>
                  <th className={styles.th}>적용</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.user_id}>
                    <td className={styles.td}>
                      <input
                        type="checkbox"
                        className={styles.noticeCheckbox}
                        aria-label={`${row.name} 선택`}
                        checked={selectedIds.includes(row.user_id)}
                        onChange={() => toggleSelected(row.user_id)}
                      />
                    </td>
                    <td className={styles.td}>
                      <Link href={`/admin/users/${row.user_id}`} className={styles.nameLink}>
                        {row.name}
                      </Link>
                      <span className={styles.mutedInline}> · {row.email}</span>
                      <Button type="button" size="sm" variant="ghost" onClick={() => setTimelineUserId(row.user_id)}>
                        결제 기록
                      </Button>
                    </td>
                    <td className={styles.td}>
                      {row.billing_exempt ? '한도 없음' : row.plan_name}
                      {!row.billing_exempt && row.subscription_status === 'PAST_DUE' ? (
                        <span className={styles.mutedInline}>
                          {' '}· 결제 대기{row.past_due_until ? `, ${formatMd(row.past_due_until)}까지` : ''}
                        </span>
                      ) : null}
                      {!row.billing_exempt && row.cancel_at_period_end ? <span className={styles.mutedInline}> · 해지 예약</span> : null}
                      {!row.billing_exempt && row.plan_name !== '무료' && !row.has_card ? <span className={styles.mutedInline}> · 카드 없음</span> : null}
                    </td>
                    <td className={styles.td}>
                      {row.billing_exempt
                        ? '-'
                        : row.next_billing_at
                          ? formatMdHm(row.next_billing_at)
                          : row.pending_benefit_months
                            ? `대기 ${row.pending_benefit_months}개월`
                            : '-'}
                      {!row.billing_exempt && row.no_charge_until ? (
                        <span className={styles.mutedInline}> · {formatMdHm(row.no_charge_until)}까지 청구 없음</span>
                      ) : null}
                      {!row.billing_exempt && row.next_billing_at && row.pending_benefit_months ? (
                        <span className={styles.mutedInline}> · 대기 {row.pending_benefit_months}개월</span>
                      ) : null}
                    </td>
                    <td className={styles.td}>{row.student_count}</td>
                    <td className={styles.td}>{row.this_month_messages}</td>
                    <td className={styles.td}>
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={busy}
                        onClick={() => setBenefitAsk([row.user_id])}
                      >
                        혜택 넣기
                      </Button>
                    </td>
                    <td className={styles.td}>
                      {enforced ? (
                        <Button
                          size="sm"
                          variant={row.billing_exempt ? 'danger' : 'secondary'}
                          disabled={busy}
                          onClick={() =>
                            setExemptAsk({ userId: row.user_id, name: row.name, on: !row.billing_exempt })
                          }
                        >
                          {row.billing_exempt ? '한도 적용' : '한도 없이 쓰기'}
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant={row.enforced_early ? 'danger' : 'secondary'}
                          disabled={busy}
                          onClick={() =>
                            setEarlyAsk({ userId: row.user_id, name: row.name, on: !row.enforced_early })
                          }
                        >
                          {row.enforced_early ? '미리 켜기 끄기' : '이 계정만 적용'}
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {timelineUserId != null ? (
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>{timelineQuery.data?.name ?? '선생님'} 기록</h2>
          </div>
          {timelineQuery.isLoading ? (
            <p className={styles.loading}>기록을 불러오는 중…</p>
          ) : (timelineQuery.data?.items.length ?? 0) === 0 ? (
            <p className={styles.empty}>기록이 없습니다.</p>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.th}>시각</th>
                    <th className={styles.th}>구분</th>
                    <th className={styles.th}>상태</th>
                    <th className={styles.th}>금액</th>
                    <th className={styles.th}>이유</th>
                  </tr>
                </thead>
                <tbody>
                  {timelineQuery.data?.items.map((item, index) => (
                    <tr key={`${item.at}-${item.kind}-${index}`}>
                      <td className={styles.td}>{formatMdHm(item.at)}</td>
                      <td className={styles.td}>{item.label}</td>
                      <td className={styles.td}>{item.status}</td>
                      <td className={styles.td}>{item.amount == null ? '-' : won(item.amount)}</td>
                      <td className={styles.td}>{item.reason ?? '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : null}

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>{enforced ? '한도 적용 중' : '한도 꺼짐'}</h2>
        </div>
        <div className={styles.formBody}>
          <Text variant="bodyMd" color="gray700" as="p">
            {enforced
              ? `전체 적용 시작 ${data?.enforced_at ? formatMdHm(data.enforced_at) : ''}. 결제 전이면 학생 10명, 알림톡 30통입니다.`
              : '한도가 꺼져 있습니다. 켜기 전에는 표의 이 계정만 적용으로 확인할 수 있습니다. 통수는 이번 달 기준으로 쌓이고, 학생 추가와 알림톡은 막지 않습니다.'}
          </Text>
          <Text variant="bodyMd" color="gray500" as="p">
            선생님 {data?.teachers ?? 0}명 · 한도를 적용하면 잠길 학생 {data?.will_lock_total ?? 0}명
          </Text>
          <div className={styles.formActions}>
            {enforced ? (
              <Button variant="danger" disabled={busy} onClick={() => setConfirm('off')}>
                전체 적용 끄기
              </Button>
            ) : (
              <Button variant="danger" disabled={busy || !data} onClick={() => setConfirm('on')}>
                전체 적용 켜기
              </Button>
            )}
          </div>
        </div>
      </section>

      <ConfirmModal
        isOpen={confirm === 'on'}
        onClose={() => setConfirm(null)}
        onConfirm={() => applySwitch(true)}
        title="전체 선생님에게 한도를 적용할까요?"
        descriptions={[
          '대기 중인 혜택이 시작합니다.',
          '나머지 계정은 무료가 됩니다.',
          '한도를 넘는 학생은 잠깁니다.',
          '모두 새 주기가 시작합니다.',
          `잠길 학생은 ${data?.will_lock_total ?? 0}명입니다.`,
        ]}
        confirmLabel="전체 적용"
        confirmVariant="danger"
      />
      <ConfirmModal
        isOpen={confirm === 'off'}
        onClose={() => setConfirm(null)}
        onConfirm={() => applySwitch(false)}
        title="한도 적용을 끌까요?"
        descriptions={[
          '한도 검사와 결제 예약을 멈춥니다.',
          '이미 낸 결제는 취소되지 않습니다.',
        ]}
        confirmLabel="끄기"
        confirmVariant="danger"
      />
      <ConfirmModal
        isOpen={benefitAsk != null}
        onClose={() => setBenefitAsk(null)}
        onConfirm={() => {
          if (!benefitAsk) return
          const target = benefitAsk
          setBenefitAsk(null)
          giveBenefits(target)
        }}
        title={
          benefitNames.length === 1
            ? `${benefitNames[0]}에게 혜택을 넣을까요?`
            : `${benefitNames.length}명에게 혜택을 넣을까요?`
        }
        descriptions={[
          `${benefitMonths}개월입니다. 요금제는 바꾸지 않습니다.`,
          benefitNames.length <= 8
            ? benefitNames.join(', ')
            : `${benefitNames.slice(0, 6).join(', ')} 외 ${benefitNames.length - 6}명`,
          '이용 중이고 카드가 있으면 다음 결제일부터 그 개월은 청구하지 않습니다. 이미 무료 개월이 있으면 그 끝이 늘어납니다.',
          '아직 무료이면 요금제를 결제할 때 적용됩니다. 카드만 등록해서는 시작하지 않습니다.',
          '한 명이 실패해도 나머지는 넣습니다.',
        ]}
        confirmLabel="혜택 넣기"
      />
      <ConfirmModal
        isOpen={earlyAsk != null}
        onClose={() => setEarlyAsk(null)}
        onConfirm={() => {
          if (!earlyAsk) return
          const target = earlyAsk
          setEarlyAsk(null)
          void run(async () => {
            await admin.setBillingEarly(target.userId, target.on)
            success(
              target.on
                ? `${target.name} 계정만 한도를 적용했습니다.`
                : `${target.name} 계정의 미리 켜기를 껐습니다.`,
            )
          })
        }}
        title={earlyAsk?.on ? `${earlyAsk.name} 계정만 한도를 적용할까요?` : `${earlyAsk?.name ?? ''} 계정의 미리 켜기를 끌까요?`}
        descriptions={
          earlyAsk?.on
            ? [
                '이 선생님부터 학생 한도와 통수 한도가 적용됩니다.',
                '한도를 넘는 학생은 잠깁니다.',
                '전체 스위치는 꺼진 채로 둡니다.',
              ]
            : ['이 계정은 다시 한도 검사 없이 이용합니다.']
        }
        confirmLabel={earlyAsk?.on ? '이 계정만 적용' : '미리 켜기 끄기'}
        confirmVariant="danger"
      />
      <ConfirmModal
        isOpen={exemptAsk != null}
        onClose={() => setExemptAsk(null)}
        onConfirm={() => {
          if (!exemptAsk) return
          const target = exemptAsk
          setExemptAsk(null)
          void run(async () => {
            await admin.setBillingExempt(target.userId, target.on)
            success(
              target.on
                ? `${target.name} 계정을 한도 없이 쓰게 했습니다.`
                : `${target.name} 계정에 한도를 다시 적용했습니다.`,
            )
          })
        }}
        title={exemptAsk?.on ? `${exemptAsk.name} 계정을 한도 없이 쓸까요?` : `${exemptAsk?.name ?? ''} 계정에 한도를 다시 적용할까요?`}
        descriptions={
          exemptAsk?.on
            ? [
                '전체 적용 전과 같이 요금제 없이 씁니다.',
                '학생 수와 알림톡 통수를 막지 않습니다.',
                '이 계정은 정기 결제하지 않습니다.',
                '이미 낸 결제는 그대로 둡니다.',
              ]
            : [
                '이 계정에 다시 요금제 한도가 적용됩니다.',
                '한도를 넘는 학생은 잠깁니다.',
              ]
        }
        confirmLabel={exemptAsk?.on ? '한도 없이 쓰기' : '한도 적용'}
        confirmVariant="danger"
      />
      <ConfirmModal
        isOpen={refundAsk}
        onClose={() => setRefundAsk(false)}
        onConfirm={() => {
          if (refundInvoiceId == null) return
          const amount = Number(refundAmount)
          setRefundAsk(false)
          void run(async () => {
            await admin.refundInvoice(refundInvoiceId, {
              amount,
              reason: refundReason.trim(),
              after: refundAfter,
            })
            success('환불했습니다.')
            setRefundInvoiceId(null)
          })
        }}
        title="이 금액으로 환불할까요?"
        descriptions={[
          `${refundName} · ${won(Number(refundAmount) || 0)}`,
          refundAfter === 'KEEP'
            ? '환불 뒤에도 구독은 유지합니다.'
            : refundAfter === 'REVERT_PLAN'
              ? '환불 뒤 이전 요금제로 바꿉니다.'
              : '환불 뒤 무료로 바꿉니다.',
          '이 환불은 선생님 앱의 자동 환불 조건과 다릅니다.',
        ]}
        confirmLabel="환불하기"
        confirmVariant="danger"
      />
    </div>
  )
}
