'use client'

import { use, useState } from 'react'
import { useRouter } from 'next/navigation'
import ArrowLeftIcon from '@/assets/icons/icon-arrow-left.svg'
import ChoiceConfirmModal from '@/components/common/ChoiceConfirmModal/ChoiceConfirmModal'
import AddStudentFormModal from '@/components/student/AddStudentFormModal/AddStudentFormModal'
import * as styles from './studentDashboard.css'
import { MSG } from './_lib/studentDashboardShared'
import { useStudentDashboard } from './_hooks/useStudentDashboard'
import { StudentProfileCard } from './_components/StudentProfileCard'
import { StudentMemoCard } from './_components/StudentMemoCard'
import { StudentStatsRow } from './_components/StudentStatsRow'
import { StudentIncompleteList } from './_components/StudentIncompleteList'
import { StudentDashboardTabs } from './_components/StudentDashboardTabs'
import { studentService } from '@/services/student'
import { useToastStore } from '@/stores/toastStore'
import { useIsPhone } from '@/hooks/useIsPhone'
import MobileStudentDashboard, { MobileStudentLoading } from './_components/MobileStudent/MobileStudentDashboard'

export default function StudentDashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: idStr } = use(params)
  const studentId = Number(idStr)
  const router = useRouter()
  const isPhone = useIsPhone()

  const dash = useStudentDashboard(studentId)
  const addToast = useToastStore((s) => s.addToast)
  const [openingParent, setOpeningParent] = useState(false)

  const openParentDashboard = async () => {
    setOpeningParent(true)
    try {
      const { token } = await studentService.openParentDashboard(studentId)
      const opened = window.open(`/parent/${token}`, '_blank')
      if (opened) opened.opener = null
    } catch {
      addToast({ variant: 'error', message: MSG.parentViewFail })
    } finally {
      setOpeningParent(false)
    }
  }

  if (isPhone == null) return null
  if (dash.loading || !dash.detail) {
    if (isPhone) return <MobileStudentLoading />
    return (
      <div className={styles.pageRoot}>
        <p className={styles.emptyState}>{MSG.loading}</p>
      </div>
    )
  }

  const { detail } = dash

  if (isPhone) {
    return (
      <MobileStudentDashboard
        dash={dash}
        detail={detail}
        openingParent={openingParent}
        onOpenParent={() => void openParentDashboard()}
      />
    )
  }

  return (
    <div className={styles.pageRoot}>
      <header className={styles.headerRow}>
        <button
          type="button"
          className={styles.backButton}
          onClick={() => router.back()}
          aria-label={MSG.back}
        >
          <ArrowLeftIcon width={24} height={24} />
        </button>
        <h1 className={styles.pageTitle} data-tour="student-heading">
          {MSG.pageTitle}
        </h1>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={styles.parentViewButton}
            onClick={() => void openParentDashboard()}
            disabled={openingParent}
            data-tour="parent-dashboard"
          >
            {MSG.parentView}
          </button>
        </div>
      </header>
      <div className={styles.columns}>
        <div className={styles.leftCol}>
          <StudentProfileCard
            detail={detail}
            academyName={dash.academyName}
            classLabel={dash.classLabel}
            onEdit={dash.editStudent.open}
          />
          <StudentMemoCard memo={detail.memo ?? ''} onSave={dash.saveMemo} locked={detail.locked} />
          <StudentStatsRow
            monthlyCompletionPct={dash.monthlyCompletionPct}
            monthlyAttendancePct={dash.monthlyAttendancePct}
            completionDelta={dash.completionDelta}
            attendanceDelta={dash.attendanceDelta}
            recentScoreParsed={dash.recentScoreParsed}
            scoreDelta={dash.scoreDelta}
            scoreDeltaIsPercent={dash.scoreDeltaIsPercent}
          />
          <StudentIncompleteList
            items={detail.incomplete_items}
            submitting={dash.completeSubmitting}
            bulkModeReset={dash.bulkModeReset}
            onSelect={dash.setCompletePending}
            onBulkComplete={dash.setBulkPending}
          />
        </div>

        <div className={styles.rightCol}>
          <StudentDashboardTabs
            mainTab={dash.mainTab}
            onTabChange={dash.setMainTab}
            period={dash.period}
            onPeriodChange={dash.setPeriod}
            scoreRows={dash.scoreRows}
            lessons={dash.lessons}
            alimRows={dash.alimRows}
            aiLoading={dash.aiLoading}
            aiText={dash.aiText}
            aiSections={dash.aiSections}
            onRefreshAi={() => void dash.loadAi(true)}
          />
        </div>
      </div>

      <ChoiceConfirmModal
        isOpen={dash.completePending != null || (dash.bulkPending?.length ?? 0) > 0}
        onClose={() => {
          if (dash.completeSubmitting) return
          dash.setCompletePending(null)
          dash.setBulkPending(null)
        }}
        onConfirm={dash.completePending != null ? dash.runCompletePending : dash.runBulkComplete}
        title={
          dash.completePending != null
            ? MSG.confirmComplete
            : MSG.confirmBulkComplete(dash.bulkPending?.length ?? 0)
        }
        descriptions={[...MSG.confirmCompleteDesc]}
        confirmLabel={MSG.completeActionLabel}
        confirmTone="primary"
        confirmDisabled={dash.completeSubmitting}
      />

      <AddStudentFormModal
        isOpen={dash.editStudent.isOpen}
        onClose={dash.editStudent.close}
        mode="edit"
        studentId={detail.id}
        defaultValues={{
          name: detail.name,
          phone: detail.phone,
          parent_phone: detail.parent_phone,
          parent_phone_2: detail.parent_phone_2 ?? '',
            school_name: detail.school_name,
            grade: detail.grade ?? '',
            class_ids: detail.classes.map((c) => c.id),
        }}
        onConfirm={dash.updateStudent}
      />
    </div>
  )
}
