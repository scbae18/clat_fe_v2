'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { MobileIcon } from '@/components/mobile/MobileUi'
import { MobileSmallButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import { FilterChip, MobileAlimtalkHome, SendStatus } from '../../../_components/MobileAlimtalk/MobileAlimtalkShared'
import * as shared from '../../../_components/MobileAlimtalk/MobileAlimtalkShared.css'
import { useHideMobileChrome, useMobileSteps } from '../../../_components/MobileAlimtalk/useMobileSteps'
import type { useAlimtalkBatches } from '../../_hooks/useAlimtalkBatches'
import { batchStatusView, formatSent, type ChipFilter } from '../../_lib/historyShared'
import MobileBatchDetail, { BatchKind } from './MobileBatchDetail'
import * as styles from './MobileHistory.css'

export default function MobileHistory({ batches }: { batches: ReturnType<typeof useAlimtalkBatches> }) {
  const { depth, forward, backTo, rootScroll } = useMobileSteps()
  const { expandedId, stats, toggleRow } = batches
  const row = depth > 0 ? batches.rows.find((item) => item.batch_id === expandedId) : undefined
  const open = row != null
  useHideMobileChrome(open)

  // 재발송이나 조회 실패로 닫히면 기록을 되돌리고, 뒤로 가기로 나가면 상세를 닫는다.
  const wasOpen = useRef(false)
  const entered = useRef(false)
  useEffect(() => {
    if (depth > 0) {
      entered.current = true
      if (expandedId == null) backTo(0)
      return
    }
    if (entered.current && expandedId != null) void toggleRow(expandedId)
    entered.current = false
  }, [depth, expandedId, backTo, toggleRow])

  useLayoutEffect(() => {
    if (wasOpen.current === open) return
    wasOpen.current = open
    window.scrollTo(0, open ? 0 : rootScroll.current)
  }, [open, rootScroll])

  if (row) {
    return (
      <MobileBatchDetail
        key={row.batch_id}
        row={row}
        detail={batches.details[row.batch_id]}
        selectedId={batches.detailSelectedStudentId}
        resending={batches.resending}
        onSelect={(id) => batches.setDetailSelectedStudentId((current) => (current === id ? null : id))}
        onResendAll={batches.resendAll}
        onResendStudent={batches.resendStudent}
        onBack={() => {
          void toggleRow(row.batch_id)
          backTo(0)
        }}
      />
    )
  }

  const filters: Array<[ChipFilter, string, number]> = [
    ['all', '전체', stats.total],
    ['complete', '발송 완료', stats.complete],
    ['fail', '실패 포함', stats.fail],
    ['LESSON', '수업 문자', stats.lesson],
    ['ATTENDANCE', '출결 문자', stats.att],
    ['BROADCAST', '공지 문자', stats.broadcast],
  ]

  return (
    <MobileAlimtalkHome active="history">
      <div className={shared.chips} role="group" aria-label="기록 필터" data-tour="alimtalk-history-filters">
        {filters.map(([id, label, count]) => (
          <FilterChip key={id} on={batches.chip === id} label={label} count={count} onClick={() => batches.setChip(id)} />
        ))}
      </div>
      <div data-tour="alimtalk-history-list">
        {batches.loading ? (
          <p className={kit.empty}>불러오는 중…</p>
        ) : batches.filtered.length === 0 ? (
          <p className={kit.empty}>표시할 발송 내역이 없어요.</p>
        ) : (
          <ul className={styles.list}>
            {batches.filtered.map((item) => {
              const status = batchStatusView(item)
              return (
                <li key={item.batch_id}>
                  <button
                    type="button"
                    className={styles.card}
                    onClick={() => {
                      if (expandedId !== item.batch_id) void toggleRow(item.batch_id)
                      forward()
                    }}
                  >
                    <span className={styles.cardTop}>
                      <span className={styles.cardDate}>{formatSent(item.sent_at)}</span>
                      <SendStatus
                        tone={status.tone}
                        label={status.tone === 'fail' ? `${item.fail_count || item.fail_student_count}건 실패` : status.label}
                      />
                      <MobileIcon name="menu-chevron" size={16} />
                    </span>
                    <BatchKind row={item} />
                    <span className={styles.sub}>{`보낸 문자 ${item.total_count}건`}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {batches.hasMore && !batches.loading ? (
        <MobileSmallButton
          tone="outline"
          full
          disabled={batches.loadingMore}
          onClick={() => void batches.loadPage(batches.page + 1, true)}
        >
          {batches.loadingMore
            ? '불러오는 중…'
            : `더 보기 (${batches.meta?.total ?? 0}건 중 ${batches.rows.length}건)`}
        </MobileSmallButton>
      ) : null}
    </MobileAlimtalkHome>
  )
}
