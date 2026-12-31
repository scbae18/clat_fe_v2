'use client'

import Button from '@/components/common/Button'
import Modal from '@/components/common/Modal'
import {
  rootStyle,
  timerIconWrapStyle,
  titleStyle,
  metaRowStyle,
  codePillStyle,
  metaTextStyle,
  summaryRowStyle,
  summaryCardRecipe,
  summaryLabelStyle,
  summaryValueStyle,
  pillsRowStyle,
  chipRecipe,
  listStyle,
  studentRowStyle,
  studentTextStyle,
  studentNameStyle,
  captionRecipe,
  statusGroupStyle,
  statusButtonRecipe,
  endWrapStyle,
} from './AttendanceDetailModal.css'
import {
  isUnconfirmedStudent,
  useAttendanceDetailSession,
  type AttendanceCheckStatus,
  type AttendanceDetailFilter,
} from '@/hooks/attendance/useAttendanceDetailSession'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import TimerIllustration from './icons/TimerIllustration'
import { useIsPhone } from '@/hooks/useIsPhone'
import { MobileActions, MobileButton, MobileSheet } from '@/components/mobile/MobileUi'
import { MobileChip, MobileSmallButton, MobileTextButton } from '@/components/mobile/MobileKit'
import * as kit from '@/components/mobile/MobileKit.css'
import * as mobile from './MobileAttendance.css'

const MOBILE_TONE = { PRESENT: 'success', LATE: 'warning', ABSENT: 'error' } as const
import type { AttendanceSessionStudentRow } from '@/services/attendance'

const LABEL: Record<AttendanceCheckStatus, string> = {
  PRESENT: '출석',
  LATE: '지각',
  ABSENT: '결석',
}

const STATUS_TONE: Record<AttendanceCheckStatus, 'present' | 'late' | 'absent'> = {
  PRESENT: 'present',
  LATE: 'late',
  ABSENT: 'absent',
}

function checkCaption(row: AttendanceSessionStudentRow): { text: string; tone: 'muted' | 'alert' } {
  if (isUnconfirmedStudent(row)) {
    return { text: '아직 확인 안 함', tone: 'alert' }
  }
  if (row.checked_at) {
    const time = format(new Date(row.checked_at), 'HH:mm', { locale: ko })
    return { text: `코드 입력 · ${time}`, tone: 'muted' }
  }
  return { text: '직접 입력', tone: 'muted' }
}

function AttendanceStatusButtons({
  status,
  unconfirmed,
  disabled,
  onChange,
}: {
  status: AttendanceCheckStatus
  unconfirmed: boolean
  disabled?: boolean
  onChange: (next: AttendanceCheckStatus) => void
}) {
  const shown = unconfirmed ? null : status
  return (
    <div className={statusGroupStyle}>
      {(Object.keys(LABEL) as AttendanceCheckStatus[]).map((key) => (
        <button
          key={key}
          type="button"
          disabled={disabled}
          className={statusButtonRecipe({ tone: shown === key ? STATUS_TONE[key] : 'idle' })}
          onClick={() => onChange(key)}
        >
          {LABEL[key]}
        </button>
      ))}
    </div>
  )
}

export interface AttendanceDetailModalProps {
  isOpen: boolean
  onClose: () => void
  sessionId: number
  className: string
  onRequestEnd: () => void
  onReopenKiosk?: () => void
}

export default function AttendanceDetailModal({
  isOpen,
  onClose,
  sessionId,
  className,
  onRequestEnd,
  onReopenKiosk,
}: AttendanceDetailModalProps) {
  const isPhone = useIsPhone()
  const detailSession = useAttendanceDetailSession({
    isOpen,
    sessionId,
  })

  const titleText = `${className} 출결 현황`
  const chips: Array<[AttendanceDetailFilter, string, number]> = [
    ['all', '전체', detailSession.counts.total],
    ['present', LABEL.PRESENT, detailSession.counts.present],
    ['late', LABEL.LATE, detailSession.counts.late],
    ['unconfirmed', '미확인', detailSession.counts.unconfirmed],
  ]

  if (isPhone) {
    const { detail, counts, filter, setFilter, filteredStudents } = detailSession
    const filters = [
      { key: 'present', label: LABEL.PRESENT, tone: 'success' },
      { key: 'late', label: LABEL.LATE, tone: 'warning' },
      { key: 'unconfirmed', label: '미확인', tone: 'muted' },
    ] as const
    const activeFilter = filters.find((item) => item.key === filter)
    return (
      <MobileSheet
        open={isOpen}
        onClose={onClose}
        label={titleText}
        title={titleText}
        surface="page"
        gap="md"
        tour="attendance-detail"
        footer={
          detail ? (
            <MobileActions>
              <MobileButton tone="gray" onClick={onClose}>
                취소
              </MobileButton>
              <MobileButton onClick={onRequestEnd} tour="attendance-detail-end">
                출결 끝내기
              </MobileButton>
            </MobileActions>
          ) : undefined
        }
      >
        {detail ? (
          <>
            <div className={mobile.summary}>
              <div className={mobile.codeRow}>
                {detail.method === 'SHARED' ? null : (
                  <div className={mobile.codeBlock}>
                    출결 코드
                    <span className={mobile.big}>{detail.code}</span>
                  </div>
                )}
                <div className={mobile.codeBlock}>
                  남은 시간
                  <span className={mobile.big} data-tone="brand">
                    {detailSession.remainingLabel}
                  </span>
                </div>
              </div>
              <div className={mobile.counts} role="group" aria-label="출결 상태별 보기">
                {filters.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={mobile.count}
                    aria-pressed={filter === item.key}
                    onClick={() => setFilter(filter === item.key ? 'all' : item.key)}
                  >
                    {item.label}
                    <span className={mobile.big} data-tone={item.tone}>
                      {counts[item.key]}
                    </span>
                  </button>
                ))}
              </div>
              {onReopenKiosk ? (
                <MobileSmallButton tone="soft" full onClick={onReopenKiosk}>
                  출석 화면 열기
                </MobileSmallButton>
              ) : null}
            </div>
            <div className={mobile.students}>
              <div className={mobile.studentsHead}>
                <h3 className={mobile.studentsTitle}>
                  {activeFilter ? `${activeFilter.label} ${filteredStudents.length}명` : `학생 ${counts.total}명`}
                </h3>
                {activeFilter ? <MobileTextButton onClick={() => setFilter('all')}>전체 보기</MobileTextButton> : null}
              </div>
              <ul className={mobile.list} data-tour="attendance-detail-students">
                {filteredStudents.length === 0 ? <li className={kit.empty}>해당하는 학생이 없어요.</li> : null}
                {filteredStudents.map((row) => {
                  const unconfirmed = isUnconfirmedStudent(row)
                  const caption = unconfirmed
                    ? null
                    : row.checked_at
                      ? format(new Date(row.checked_at), 'HH:mm')
                      : '직접 입력'
                  return (
                    <li key={row.student_id} className={mobile.studentRow}>
                      <span className={mobile.studentCopy}>
                        <span className={mobile.studentName}>{row.student_name}</span>
                        {caption ? <span className={mobile.studentTime}>{caption}</span> : null}
                      </span>
                      <span className={mobile.studentChips}>
                        {(Object.keys(LABEL) as AttendanceCheckStatus[]).map((key) => (
                          <MobileChip
                            key={key}
                            tone={MOBILE_TONE[key]}
                            on={!unconfirmed && row.status === key}
                            disabled={detailSession.patching === row.student_id}
                            onClick={() => void detailSession.onStatusChange(row.student_id, key)}
                          >
                            {LABEL[key]}
                          </MobileChip>
                        ))}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </>
        ) : (
          <p className={kit.empty}>출결 현황을 불러오는 중이에요.</p>
        )}
      </MobileSheet>
    )
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="form"
      footer={
        detailSession.detail ? (
          <div className={endWrapStyle}>
            <Button
              type="button"
              variant="primary"
              size="form"
              fullWidth
              onClick={onRequestEnd}
              data-tour="attendance-detail-end"
            >
              출결 끝내기
            </Button>
          </div>
        ) : null
      }
    >
      <div className={rootStyle} data-tour="attendance-detail">
        <div className={timerIconWrapStyle}>
          <TimerIllustration />
        </div>
        <h2 className={titleStyle}>{titleText}</h2>

        {detailSession.detail && (
          <>
            <div className={metaRowStyle}>
              {detailSession.detail.method === 'SHARED' ? null : (
                <span className={codePillStyle}># {detailSession.detail.code}</span>
              )}
              <span className={metaTextStyle}>남은 시간 {detailSession.remainingLabel}</span>
              <span className={metaTextStyle}>전체 {detailSession.detail.total_count}명</span>
            </div>

            <div className={summaryRowStyle}>
              <div className={summaryCardRecipe({ tone: 'present' })}>
                <p className={summaryLabelStyle}>{LABEL.PRESENT}</p>
                <p className={summaryValueStyle}>{detailSession.counts.present}</p>
              </div>
              <div className={summaryCardRecipe({ tone: 'late' })}>
                <p className={summaryLabelStyle}>{LABEL.LATE}</p>
                <p className={summaryValueStyle}>{detailSession.counts.late}</p>
              </div>
              <div className={summaryCardRecipe({ tone: 'unconfirmed' })}>
                <p className={summaryLabelStyle}>미확인</p>
                <p className={summaryValueStyle}>{detailSession.counts.unconfirmed}</p>
              </div>
            </div>

            <div className={pillsRowStyle}>
              {chips.map(([key, label, count]) => (
                <button
                  key={key}
                  type="button"
                  className={chipRecipe({ active: detailSession.filter === key })}
                  onClick={() => detailSession.setFilter(key)}
                >
                  {label} {count}
                </button>
              ))}
            </div>

            <div className={listStyle} data-tour="attendance-detail-students">
              {detailSession.filteredStudents.map((row) => {
                const caption = checkCaption(row)
                const unconfirmed = isUnconfirmedStudent(row)
                return (
                  <div key={row.student_id} className={studentRowStyle}>
                    <div className={studentTextStyle}>
                      <span className={studentNameStyle} title={row.student_name}>
                        {row.student_name}
                      </span>
                      <span className={captionRecipe({ tone: caption.tone })}>{caption.text}</span>
                    </div>
                    <AttendanceStatusButtons
                      status={row.status}
                      unconfirmed={unconfirmed}
                      disabled={detailSession.patching === row.student_id}
                      onChange={(next) => void detailSession.onStatusChange(row.student_id, next)}
                    />
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
