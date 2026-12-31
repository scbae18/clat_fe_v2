'use client'

import * as baseStyles from '../alimtalkSettings.css'
import * as styles from './history.css'
import { AlimtalkPageHeader } from '../_components/AlimtalkTabs'
import { useAlimtalkBatches } from './_hooks/useAlimtalkBatches'
import { HistoryFilterChips } from './_components/HistoryFilterChips'
import { HistoryBatchTable } from './_components/HistoryBatchTable'
import MobileHistory from './_components/MobileHistory/MobileHistory'
import { useIsPhone } from '@/hooks/useIsPhone'

export default function AlimtalkHistoryPage() {
  const batches = useAlimtalkBatches()
  const isPhone = useIsPhone()

  if (isPhone == null) return null
  if (isPhone) return <MobileHistory batches={batches} />

  return (
    <div className={baseStyles.pageRoot}>
      <AlimtalkPageHeader />

      <div data-tour="alimtalk-history-filters">
        <HistoryFilterChips
          chip={batches.chip}
          onChipChange={batches.setChip}
          stats={batches.stats}
        />
      </div>

      <div data-tour="alimtalk-history-list">
        {batches.loading ? (
          <div className={styles.emptyState}>불러오는 중…</div>
        ) : batches.filtered.length === 0 ? (
          <div className={styles.emptyState}>표시할 발송 내역이 없어요.</div>
        ) : (
          <HistoryBatchTable
            rows={batches.filtered}
            expandedId={batches.expandedId}
            details={batches.details}
            detailLoading={batches.detailLoading}
            detailSelectedStudentId={batches.detailSelectedStudentId}
            resending={batches.resending}
            onToggleRow={(id) => void batches.toggleRow(id)}
            onSelectStudent={(studentId) =>
              batches.setDetailSelectedStudentId((current) =>
                current === studentId ? null : studentId,
              )
            }
            onResendAll={batches.resendAll}
            onResendStudent={batches.resendStudent}
          />
        )}
      </div>

      {batches.hasMore && !batches.loading && (
        <div className={styles.loadMoreRow}>
          <button
            type="button"
            className={styles.loadMoreBtn}
            disabled={batches.loadingMore}
            onClick={() => void batches.loadPage(batches.page + 1, true)}
          >
            {batches.loadingMore
              ? '불러오는 중…'
              : `더 보기 (${batches.meta?.total ?? 0}건 중 ${batches.rows.length}건 로드)`}
          </button>
        </div>
      )}
    </div>
  )
}
